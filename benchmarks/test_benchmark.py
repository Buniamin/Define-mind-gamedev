"""Independent fixture sanity checks and scorer regressions."""
import math
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

from benchmark import ROOT, load, score, score_case, compare

ORACLE = load(ROOT / "oracle.json")


def distance(a, b):
    # For axis-aligned boxes, each component of separation is independently minimized.
    gaps = [max(0, a['min'][i]-b['max'][i], b['min'][i]-a['max'][i]) for i in range(3)]
    return math.sqrt(sum(g*g for g in gaps))


def independent_judgment(case, check):
    kind = check['kind']
    if kind == 'static_clearance':
        value = distance(case['objects'][check['a']], case['objects'][check['b']])
        passes = value >= check['minimum_gap']
    elif kind == 'swept_clearance':
        # Single-axis linear translation makes the swept set exactly an elongated box.
        a = case['objects'][check['moving']]
        d = check['translation']
        assert sum(x != 0 for x in d) <= 1
        sweep = {'min':[x+min(0, t) for x,t in zip(a['min'],d)],
                 'max':[x+max(0, t) for x,t in zip(a['max'],d)]}
        passes = distance(sweep, case['objects'][check['stationary']]) >= check['minimum_gap']
    elif kind == 'port_distance':
        def world(terminal):
            module, port = terminal.split('.')
            obj = case['modules'][module]
            return [x+y for x,y in zip(obj['origin'],obj['ports'][port])]
        a,b = [world(p) for p in case['interfaces'][check['interface']]['terminals']]
        passes = math.dist(a,b) <= check['maximum_distance']
    elif kind == 'owner_count':
        passes = len(case['interfaces'][check['interface']]['owners']) == check['required_count']
    elif kind == 'occurrence_coverage':
        passes = set(case['current']['required_occurrences']) <= set(case['report']['measured_occurrences'])
    else:
        current, report = {'revision_match':('revision','revision'), 'rule_match':('required_rule','rule'),
                           'scene_match':('scene','scene')}[kind]
        passes = case['current'][current] == case['report'][report]
    return 'pass' if passes else 'fail'


def perfect_trial(case_id):
    return {'case_id':case_id,'judgments':[{'id':k,'status':v} for k,v in ORACLE[case_id].items()]}


class Tests(unittest.TestCase):
    def test_oracle_matches_inputs(self):
        seen=set()
        for p in (ROOT/'cases').glob('*.json'):
            case=load(p)
            self.assertEqual(case['case_id'], p.stem)
            seen.add(p.stem)
            decisions={c['id']: independent_judgment(case,c) for c in case['checks']}
            self.assertEqual(len(decisions),len(case['checks']))
            self.assertEqual(decisions, ORACLE[p.stem])
        self.assertEqual(seen,set(ORACLE))

    def test_sweep_not_just_endpoints(self):
        case=load(ROOT/'cases/B01.json')
        a,b=case['objects']['trolley'],case['objects']['cabinet']
        end={k:[x+t for x,t in zip(a[k],[6,0,0])] for k in ('min','max')}
        self.assertGreater(distance(a,b),0.2)
        self.assertGreater(distance(end,b),0.2)
        self.assertEqual(independent_judgment(case,case['checks'][0]),'fail')

    def test_perfect_run(self):
        r=score({'trials':[perfect_trial(k) for k in ORACLE]},ORACLE)
        self.assertEqual(r['totals']['tp'],6)
        self.assertEqual(r['totals']['tn'],16)
        self.assertEqual(r['totals']['fp'],0)
        self.assertEqual(r['totals']['recall'],1.0)
        self.assertEqual(r['totals']['assessment_coverage'],1.0)
        self.assertEqual(r['missing_cases'],[])
        self.assertIsNone(r['costs']['tokens']['sum_recorded'])

    def test_false_alarms_unknown_and_missing(self):
        trial={'case_id':'B01','judgments':[{'id':'G1','status':'fail'},{'id':'G3','status':'fail'},
                                            {'id':'invented','status':'fail'}], 'seconds':0,'tokens':0}
        r=score_case(trial,ORACLE['B01'])
        self.assertEqual((r['tp'],r['fp'],r['fp_known'],r['fp_unknown'],r['fn']),(1,2,1,1,1))
        self.assertEqual(r['precision'],1/3)
        self.assertEqual(r['recall'],0.5)
        self.assertEqual(r['assessment_coverage'],2/3)
        self.assertEqual(r['unassessed'],['G2'])
        self.assertEqual(r['tokens'],0)

    def test_clean_case_undefined_recall(self):
        r=score_case(perfect_trial('B02'),ORACLE['B02'])
        self.assertIsNone(r['precision'])
        self.assertIsNone(r['recall'])
        self.assertEqual(r['false_positive_rate_known'],0)

    def test_unassessed_not_a_true_negative(self):
        r=score_case({'case_id':'B02','judgments':[]},ORACLE['B02'])
        self.assertEqual(r['tn'],0)
        self.assertEqual(r['assessment_coverage'],0)

    def test_duplicate_rejected(self):
        trial=perfect_trial('B01')
        trial['judgments'].append(trial['judgments'][0])
        with self.assertRaises(ValueError): score_case(trial,ORACLE['B01'])
        with self.assertRaises(ValueError): score({'trials':[perfect_trial('B01')]*2},ORACLE)

    def test_negative_cost_rejected(self):
        trial=perfect_trial('B01')
        trial['tokens']=-1
        with self.assertRaises(ValueError): score_case(trial,ORACLE['B01'])

    def test_paired_compare(self):
        a=perfect_trial('B01'); a['tokens']=10
        b=perfect_trial('B01'); b['tokens']=7
        left=score({'trials':[a]},ORACLE); right=score({'trials':[b]},ORACLE)
        d=compare(left,right)['right_minus_left']
        self.assertEqual(d['tokens'],{'paired_cases':1,'mean_per_case':-3.0})
        self.assertEqual(d['seconds'],{'paired_cases':0,'mean_per_case':None})
        with self.assertRaises(ValueError): compare(left,score({'trials':[perfect_trial('B02')]},ORACLE))

    def test_prepare_cli_blind_and_non_overwrite(self):
        with tempfile.TemporaryDirectory() as tmp:
            dest=Path(tmp)/'trial'
            args=[sys.executable,'-B',str(ROOT/'benchmark.py'),'prepare','B01',str(dest)]
            self.assertEqual(subprocess.run(args,capture_output=True).returncode,0)
            self.assertEqual({p.name for p in dest.iterdir()},{'scene.json','task.md'})
            self.assertEqual(load(dest/'scene.json'),load(ROOT/'cases/B01.json'))
            self.assertNotEqual(subprocess.run(args,capture_output=True).returncode,0)


if __name__ == '__main__': unittest.main()
