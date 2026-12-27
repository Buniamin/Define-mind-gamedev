import tempfile
import copy
import json
from pathlib import Path
import sys
import unittest
import re
from xml.etree import ElementTree

root = Path(__file__).resolve().parents[1]
sys.path.insert(0,str(root/'tools'))
import init
import board
import check


class Gate(unittest.TestCase):
    def setUp(self):
        self.c = check.read(root/'example/gate.json')
        self.d = check.read(root/'example/observed.json')

    def verify(self):
        return check.verify(self.c,self.d)

    def test_saved(self):
        result = self.verify()
        self.assertEqual(result['result'],'PASS')
        self.assertAlmostEqual(result['measurements']['mesh']['width_m'],2.1,places=5)

    def test_missing(self):
        self.d['items'].pop()
        self.assertEqual(self.verify()['result'],'FAIL')

    def test_extra(self):
        self.d['items'].append(dict(name='crate',kind='mesh',lo=[0,0,0],hi=[.1,.1,.1]))
        self.assertIn('mesh: intrusion candidate crate',self.verify()['issues'])

    def test_stale(self):
        self.d['revision'] = 'other'
        self.assertRaises(ValueError,self.verify)

    def test_duplicate(self):
        self.d['items'].append(self.d['items'][0])
        self.assertRaises(ValueError,self.verify)

    def test_nonfinite(self):
        self.d['items'][0]['hi'][1] = float('nan')
        self.assertRaises(ValueError,self.verify)

    def test_shares(self):
        west = next(i for i in self.d['items'] if i['name']=='West')
        east = next(i for i in self.d['items'] if i['name']=='East')
        west['hi'][0] = -1.005
        east['lo'][0] = 1.005
        self.assertEqual(self.verify()['result'],'PASS')
        west['hi'][0] = -.99
        self.assertIn('mesh: West allocation', self.verify()['issues'])
        east['lo'][0] = .99
        self.assertIn('mesh: width',self.verify()['issues'])

    def unity(self):
        self.d.update(frame='UNITY',probes=9,source='synthetic')
        for item in self.d['items']:
            for k in ('lo','hi'):
                x,y,z = item[k]
                item[k] = [x,z,y]
        for item in copy.deepcopy(self.d['items']):
            item['kind'] = 'solid'
            self.d['items'].append(item)

    def test_synthetic_unity(self):
        self.unity()
        self.assertEqual(self.verify()['result'],'PASS')
        self.d['items'][-1]['hi'][1] += .1
        self.assertEqual(self.verify()['result'],'FAIL')

    def test_individually_valid_mismatch(self):
        self.unity()
        west = next(i for i in self.d['items'] if i['name']=='West' and i['kind']=='solid')
        west['hi'][0] += .02
        self.assertEqual(self.verify()['issues'],['mesh/solid mismatch: West'])

    def test_missing_solid(self):
        self.unity()
        self.d['items'].pop()
        self.assertEqual(self.verify()['result'],'FAIL')

    def test_bad_probes(self):
        self.unity()
        self.d['probes'] = 8
        self.assertRaises(ValueError,self.verify)

    def test_wrong_axis(self):
        self.unity()
        floor = self.d['items'][0]
        floor['lo'][2],floor['hi'][2] = -3,2
        self.assertEqual(self.verify()['result'],'FAIL')

    def test_duplicate_keys(self):
        self.assertRaises(ValueError,json.loads,'{"a":1,"a":2}',object_pairs_hook=check.unique)


class Work(unittest.TestCase):
    def setUp(self):
        self.b = check.read(root/'example/board.json')
        self.jobs = self.b['jobs']

    def block(self):
        self.assertRaises(ValueError,board.inspect,self.b)

    def test_ready(self):
        self.assertEqual(board.inspect(self.b)['eligible'],['E','W'])
        for j in self.jobs[:2]:
            j.update(state='accepted',delivery=j['id']+'-v1')
        self.assertEqual(board.inspect(self.b)['eligible'],['M'])

    def test_stale(self):
        self.jobs[1]['base']='R0'
        self.block()

    def test_collide(self):
        self.jobs[1]['writes']=['PARTS/west.blend']
        self.block()

    def test_subtree(self):
        self.jobs[1]['claims']=['gate-01']
        self.block()

    def test_escape(self):
        self.jobs[1]['writes']=['../x']
        self.block()

    def test_budget(self):
        self.jobs[1]['cost']['opening_mm']=46
        self.block()

    def test_cycle(self):
        self.jobs[0]['after']=['M']
        self.block()

    def test_early(self):
        self.jobs[2]['state']='active'
        self.block()

    def test_reviewer(self):
        self.jobs[-1]['owner']='integrator'
        self.block()

    def test_coverage(self):
        self.jobs[-1]['after']=['W']
        self.block()

    def test_capacity(self):
        c = check.read(root/'example/gate.json')
        self.assertEqual(c['revision'],self.b['base'])
        self.assertEqual(c['id'],self.b['interface'])
        for j in self.jobs[:2]:
            self.assertAlmostEqual(c['inward_limit'][j['claims'][0].split('/')[1]]*1000,
                                   j['cost']['opening_mm'])
        self.assertAlmostEqual((c['boxes']['East'][0][0]-c['boxes']['West'][1][0]-c['min_width'])*1000,
                               self.b['capacity']['opening_mm'])

    def test_scale(self):
        base = self.jobs[0]
        self.b['jobs'] = [dict(base,id=str(i),owner='p'+str(i),writes=['area/'+str(i)],
                               cost={},claims=['zone/'+str(i)]) for i in range(200)]
        self.b['jobs'].append(dict(self.jobs[-1],after=[str(i) for i in range(200)]))
        self.assertEqual(len(board.inspect(self.b)['eligible']),200)


class Setup(unittest.TestCase):
    def test_init(self):
        with tempfile.TemporaryDirectory() as tmp:
            p = Path(tmp)/'Game'
            init.scaffold(p,['A','B'])
            self.assertTrue((p/'Zones/B/Delivery').is_dir())
            self.assertTrue((p/'Guide/START.md').is_file())
            self.assertTrue((p/'Guide/unity.md').is_file())
            notice = (root.parents[1] if root.parent.name == 'references' and
                      (root.parents[1]/'SKILL.md').is_file() else root)/'LICENSE'
            if notice.is_file():
                self.assertEqual(notice.read_bytes(),(p/'Guide/LICENSE').read_bytes())
            self.assertFalse((p/'LICENSE').exists())
            self.assertRaises(ValueError,init.scaffold,root,['A'])
            self.assertRaises(FileExistsError,init.scaffold,p,['A'])
            for page in (p/'Zones').rglob('*.md'):
                for link in re.findall(r'\]\(([^)]+)\)',page.read_text()):
                    self.assertTrue((page.parent/link).is_file())

    def test_invalid_zone(self):
        with tempfile.TemporaryDirectory() as tmp:
            for ids in [['A','A'],['../escape'],[]]:
                self.assertRaises(ValueError,init.scaffold,Path(tmp)/'Game',ids)


class Docs(unittest.TestCase):
    def test_structure(self):
        for p in root.rglob('*.md'):
            s = p.read_text()
            self.assertEqual(s.count('```')%2,0,p)
            body = re.sub(r'```.*?```','',s,flags=re.S)
            headings = re.findall(r'^(#+) (.+)$',body,re.M)
            self.assertEqual(sum(h=='#' for h,t in headings),1,p)
            self.assertEqual(len(headings),len(set(t for h,t in headings)),p)
            prev = 0
            for h,t in headings:
                self.assertLessEqual(len(h),prev+1,(p,t))
                prev = len(h)
            for link in re.findall(r'\]\(([^)]+)\)',body):
                if link.startswith(('https://','http://')):
                    continue
                dest = (p.parent/link).resolve()
                self.assertTrue(dest.is_file() and root in dest.parents,(p,link))

    def test_drawing(self):
        ElementTree.parse(root/'visual/gate.svg')

    def test_entry_size(self):
        self.assertLess(len((root/'START.md').read_text()),2500)


if __name__ == '__main__':
    unittest.main()
