#!/usr/bin/env python3
"""Prepare blind tasks and score their discrete decisions. Python 3.9+, stdlib only."""
import argparse
import json
import math
from pathlib import Path
import shutil
import sys

ROOT = Path(__file__).resolve().parent
STATUSES = {"pass", "fail", "unassessed"}


def load(path):
    return json.loads(Path(path).read_text(encoding="utf-8"))


def ratio(n, d):
    return n / d if d else None


def cost(trial, key):
    value = trial.get(key)
    if value is not None and (
        type(value) not in (int, float) or not math.isfinite(value) or value < 0
        or (key == "tokens" and type(value) is not int)
    ):
        raise ValueError(f"{key} must be a nonnegative {'integer' if key == 'tokens' else 'number'} or null")
    return value


def summarize(row):
    tp, fp, fn = (row[k] for k in ("tp", "fp", "fn"))
    return {**row, "precision": ratio(tp, tp + fp), "recall": ratio(tp, tp + fn),
            "false_positive_rate_known": ratio(row["fp_known"], row["actual_negative"]),
            "assessment_coverage": ratio(row["assessed"], row["candidates"])}


def score_case(trial, truth):
    decisions = {}
    judgments = trial.get("judgments")
    if not isinstance(judgments, list):
        raise ValueError("judgments must be a list")
    for item in judgments:
        check_id, status = item["id"], item["status"]
        if not isinstance(check_id, str) or not check_id or status not in STATUSES:
            raise ValueError("Judgment needs a nonempty id and pass/fail/unassessed status")
        if check_id in decisions:
            raise ValueError(f"Duplicate judgment: {check_id}")
        decisions[check_id] = status
    expected_fail = {k for k, v in truth.items() if v == "fail"}
    expected_pass = set(truth) - expected_fail
    predicted_fail = {k for k, v in decisions.items() if v == "fail"}
    unknown = set(decisions) - set(truth)
    fp_known = predicted_fail & expected_pass
    fp_unknown = predicted_fail & unknown
    unassessed = {k for k in truth if decisions.get(k, "unassessed") == "unassessed"}
    row = dict(tp=len(predicted_fail & expected_fail), fp=len(fp_known | fp_unknown),
               fp_known=len(fp_known), fp_unknown=len(fp_unknown), fn=len(expected_fail - predicted_fail),
               tn=sum(decisions.get(k) == "pass" for k in expected_pass),
               candidates=len(truth), assessed=len(truth) - len(unassessed),
               actual_negative=len(expected_pass), actual_positive=len(expected_fail))
    return {"case_id": trial["case_id"], **summarize(row),
            "missed_faults": sorted(expected_fail - predicted_fail),
            "false_alarms": sorted(fp_known | fp_unknown), "unknown_ids": sorted(unknown),
            "unassessed": sorted(unassessed), "seconds": cost(trial, "seconds"), "tokens": cost(trial, "tokens")}


def score(run, oracle):
    trials = run["trials"]
    if not isinstance(trials, list) or not trials:
        raise ValueError("trials must be a nonempty list")
    rows, seen = [], set()
    for trial in trials:
        case_id = trial["case_id"]
        if case_id not in oracle or case_id in seen:
            raise ValueError(f"Unknown or duplicate case: {case_id}")
        seen.add(case_id)
        rows.append(score_case(trial, oracle[case_id]))
    keys = ("tp", "fp", "fp_known", "fp_unknown", "fn", "tn", "candidates", "assessed", "actual_negative", "actual_positive")
    totals = summarize({k: sum(row[k] for row in rows) for k in keys})
    costs = {}
    for key in ("seconds", "tokens"):
        measured = [row[key] for row in rows if row[key] is not None]
        costs[key] = {"recorded_cases": len(measured), "sum_recorded": sum(measured) if measured else None,
                      "mean_recorded": sum(measured) / len(measured) if measured else None}
    return {"condition": run.get("condition"), "scored_cases": sorted(seen),
            "missing_cases": sorted(set(oracle)-seen), "totals": totals, "costs": costs, "cases": rows}


def compare(left, right):
    if left["scored_cases"] != right["scored_cases"]:
        raise ValueError("Compare only identical case sets; scoring incomplete runs is allowed, but do not compare unmatched cases")
    delta = {}
    for key in ("precision", "recall", "false_positive_rate_known", "assessment_coverage", "fp", "fn"):
        a, b = left["totals"][key], right["totals"][key]
        delta[key] = b-a if a is not None and b is not None else None
    for key in ("seconds", "tokens"):
        # Only use cost differences for cases with measurements in both conditions.
        a_by_case = {r["case_id"]: r[key] for r in left["cases"]}
        diffs = [r[key]-a_by_case[r["case_id"]] for r in right["cases"]
                 if r[key] is not None and a_by_case[r["case_id"]] is not None]
        delta[key] = {"paired_cases": len(diffs), "mean_per_case": sum(diffs)/len(diffs) if diffs else None}
    return {"left": left, "right": right, "right_minus_left": delta}


def prepare(case_id, destination):
    source = ROOT / "cases" / f"{case_id}.json"
    # Prevent arbitrary paths and protect existing trial data.
    if case_id not in {p.stem for p in (ROOT / "cases").glob("*.json")}:
        raise ValueError(f"Unknown case: {case_id}")
    destination = Path(destination)
    destination.mkdir(parents=True, exist_ok=False)
    shutil.copyfile(source, destination / "scene.json")
    shutil.copyfile(ROOT / "task.md", destination / "task.md")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    sub = parser.add_subparsers(dest="command", required=True)
    p = sub.add_parser("prepare", help="export only the input files to a new blind trial directory")
    p.add_argument("case_id")
    p.add_argument("destination", type=Path)
    p = sub.add_parser("score", help="score one run")
    p.add_argument("run", type=Path)
    p = sub.add_parser("compare", help="score and compare two matched runs (right minus left)")
    p.add_argument("left", type=Path)
    p.add_argument("right", type=Path)
    args = parser.parse_args()
    try:
        if args.command == "prepare":
            prepare(args.case_id, args.destination)
            print(f"Trial input: {args.destination}")
            return 0
        oracle = load(ROOT / "oracle.json")
        output = score(load(args.run), oracle) if args.command == "score" else compare(
            score(load(args.left), oracle), score(load(args.right), oracle))
        print(json.dumps(output, indent=2, allow_nan=False))
        return 0
    except (OSError, ValueError, TypeError, KeyError) as exc:
        print(f"benchmark: {exc}", file=sys.stderr)
        return 2


if __name__ == "__main__":
    raise SystemExit(main())
