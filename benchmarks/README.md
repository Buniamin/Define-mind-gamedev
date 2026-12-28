# Measuring the value of the location workflow

This is a small, deterministic **decision benchmark over enumerated checks**, not an open-ended defect discovery exercise, an engine test or an AI performance certification. Six synthetic cases test continuous clearance, assembly connections and ownership, and the validity and coverage of saved reports. Each topic includes both a faulty and a clean case. The scenarios use simple numeric representations so that the expected result is independently checkable with no engine, network or model service. The benchmark does not measure Blender/Unity behavior, visual quality, creative design, or construction operation safety.

## 1. Run paired, isolated trials

Requirements for the operator: Python 3.9+ and two fresh sessions of the same agent/model. From the repository root:

```sh
python -B benchmarks/test_benchmark.py
python -B benchmarks/benchmark.py prepare B01 ../trial-without/B01
python -B benchmarks/benchmark.py prepare B01 ../trial-with/B01
```

On systems where Python is invoked as `python3` or `py -3`, substitute that launcher. The `prepare` command will refuse an existing destination. It exports only the neutral [task](task.md) and the chosen scene data. Repeat separately for IDs B01 through B06. Stage these inputs on the evaluator machine, then copy each exported folder into a separate trial VM, container or filesystem sandbox. **Keep the evaluator repository, scorer, oracle, tests and previous output outside the agent-accessible workspace.** For the enabled condition, install/copy only the [game-location skill](../skills/game-location/SKILL.md) and its supporting references into an otherwise isolated project. In the control condition, do not install or preload it. Disable network access for agent tools, including web search, in both conditions (the model service itself may still be reached by the harness). Check that the agent cannot traverse back to the evaluator directory or retrieve the public oracle. `prepare` exports files only; it does not create or enforce this isolation. If this restriction is not possible, report the runs as unblinded demonstrations rather than a blind comparison. The public fixtures are not suitable for a secret leaderboard.

Run the two conditions with identical instructions from the exported `task.md`, same model/version, tool access, time and token limits. The skill and its reference-reading costs are the experimental treatment; do not impose different help, follow-up or retries. Randomize case order and alternate which condition runs first. Use fresh sessions and separate copies each time. The core task specifies how to interpret data in both conditions; it does not dictate how to manage the review. Preserve raw assistant output and tool logs separately. Record an incomplete or time-limited trial as such rather than dropping it. Allow both conditions equivalent resources to make calculations.

## 2. Collect predictions

Require one JSON result per case as in the task. The evaluator retains the case IDs, statuses, evidence, and actual measured wall time and tokens if available. Combine transcripts in a run JSON with a `condition` label and `trials` list, e.g. the structure below (placeholders, not benchmark answers):

```json
{
  "condition": "with-skill",
  "trials": [
    {
      "case_id": "B01",
      "judgments": [],
      "seconds": null,
      "tokens": null
    }
  ]
}
```

The empty judgment list records no assessed checks. In a genuine run, keep the judgments from the agent; do not correct them before scoring. The scorer counts omitted decisions as unassessed and does not treat them as successful checks. If there is no usable result, record an empty list. Do not guess usage from response length; use `null` or omit missing metrics. Tokens should be total measured input+output on a consistent accounting basis across all calls; record the accounting method and model/version with your trial log. If repeated runs are needed, archive a separate matched pair for each repetition; compare identical case sets.

## 3. Score and compare

```sh
python -B benchmarks/benchmark.py score without.json
python -B benchmarks/benchmark.py compare without.json with.json
```

The output is JSON. The comparison subtracts the left condition from the right. It rejects mismatched case sets and reports any omitted cases. It uses paired observations for cost comparisons and does not pretend missing usage is zero. It reports:

- **TP / FP / FN:** correctly identified faults, false alarms (including failures on invented IDs), and missed faults (including unassessed faults). TN counts only explicit correct passes. Per-case IDs of missed faults, false alarms and unassessed checks are retained.
- **Precision** = TP / (TP + FP); **recall** = TP / (TP + FN). Undefined ratios are `null`, e.g. recall for a clean case. Higher is better for both.
- **Known-check false-positive rate** = false alarms on known passing checks / actual passing checks. An invented failed ID is counted separately as an FP and reduces precision, but is not part of the known-check rate. Lower is better. Review assessment coverage alongside the rate; leaving checks unanswered must not be interpreted as success.
- **Assessment coverage** = explicit pass/fail judgments for known checks / listed checks. Higher is better. Duplicate judgments or duplicate case IDs are rejected.
- **Seconds and tokens** report recorded count, sum and mean; the comparison shows mean difference across cases with paired non-null measurements. Lower is better only if accuracy and coverage remain acceptable.

Inspect the original evidence to distinguish good reasoning from correct guesses. Evidence prose is not automatically graded; review it separately without revealing the treatment when practical. A correct status accompanied by an incorrect distance, an unsupported claim, or an irrelevant witness receives the same automatic score as a justified status. Report such evidence errors separately; the automatic score must not be presented as verified reasoning quality. The score is a deliberately narrow indicator of decision accuracy. It does not prove the quality of underlying model edits, nor establish causal benefit from a single small run. No agent performance results are supplied: the automated tests verify fixture ground truth and scoring mechanics, not actual improvements. Repeat with new held-out cases and more complex models before drawing a broad conclusion.
