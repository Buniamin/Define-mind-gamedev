"""Offline tests using transient numeric fixtures. No microphone or speech."""
import json
from pathlib import Path
import tempfile
import unittest
import wave
from assemble import assemble

example = Path(__file__).resolve().parents[1]/'forms'/'cuts.example.json'


class EditTest(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name)
        self.plan = self.root/'cuts.json'
        self.out = self.root/'preview.wav'
        self.cuts = json.loads(example.read_text())['cuts']

    def sources(self, rate=48000,width=2,channels=1):
        for i,cut in enumerate(self.cuts[:2]):
            value = (-1 if i else 1) * 2**(width*8-3)
            pattern = [value, -value][:channels]
            frame = b''.join(n.to_bytes(width,'little',signed=True) for n in pattern)
            with wave.open(str(self.root/cut['file']),'wb') as f:
                f.setparams((channels,width,rate,0,'NONE',''))
                f.writeframes(frame*(4*rate))

    def run_plan(self, out=True):
        self.plan.write_text(json.dumps(dict(cuts=self.cuts)))
        return assemble(self.plan,self.out if out else None)

    def test_preview(self):
        self.sources()
        before = {p:p.read_bytes() for p in self.root.glob('*.wav')}
        report = self.run_plan()
        self.assertEqual(report['frames'],132000)
        self.assertEqual(report['duration_s'],2.75)
        for p,b in before.items():
            self.assertEqual(p.read_bytes(),b)

    def test_dry(self):
        self.sources()
        self.assertEqual(self.run_plan(False)['mode'],'plan only')
        self.assertFalse(self.out.exists())

    def test_24_stereo(self):
        self.sources(width=3,channels=2)
        self.run_plan()
        with wave.open(str(self.out),'rb') as f:
            f.setpos(1390*48)
            data=f.readframes(40*48)
            values=[int.from_bytes(data[i:i+3],'little',signed=True) for i in range(0,len(data),3)]
            self.assertEqual(values[:2],[2**21,-2**21])
            self.assertEqual(values[-2:],[-2**21,2**21])
            self.assertEqual(values[::2],sorted(values[::2],reverse=True))
            self.assertTrue(all(x==-y for x,y in zip(values[::2],values[1::2])))

    def test_no_overlap(self):
        self.sources(rate=44100)
        self.cuts[1]['overlap_ms']=0
        self.assertEqual(self.run_plan()['frames'],round(2.79*44100))

    def test_repeated_cut(self):
        self.sources()
        self.cuts.append(dict(self.cuts[0],overlap_ms=20))
        self.assertEqual(self.run_plan()['frames'],4160*48)

    def test_original(self):
        self.sources()
        self.out=self.root/self.cuts[0]['file']
        before=self.out.read_bytes()
        self.assertRaises(ValueError,self.run_plan)
        self.assertEqual(self.out.read_bytes(),before)

    def test_previous(self):
        self.sources()
        self.out.write_bytes(b'previous')
        self.assertRaises(ValueError,self.run_plan)
        self.assertEqual(self.out.read_bytes(),b'previous')

    def test_missing(self):
        self.assertRaises(ValueError,self.run_plan)
        self.assertFalse(self.out.exists())

    def test_bad_range(self):
        self.sources()
        self.cuts[1]['end_ms']=4500
        self.assertRaises(ValueError,self.run_plan)

    def test_overrun(self):
        self.sources()
        self.cuts.append(dict(self.cuts[0],overlap_ms=1340))
        self.assertRaises(ValueError,self.run_plan)

    def test_mismatch(self):
        self.sources()
        with wave.open(str(self.root/self.cuts[1]['file']),'wb') as f:
            f.setparams((1,2,44100,0,'NONE',''))
            f.writeframes(bytes(4*44100*2))
        self.assertRaises(ValueError,self.run_plan)

    def test_bounds(self):
        self.sources()
        self.cuts[1]['file']='../outside.wav'
        self.assertRaises(ValueError,self.run_plan)

    def test_truncated(self):
        self.sources()
        with (self.root/self.cuts[1]['file']).open('r+b') as f:
            f.truncate(110000)
        self.assertRaises(ValueError,self.run_plan)
        self.assertFalse(self.out.exists())


if __name__=='__main__':
    unittest.main()
