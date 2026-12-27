"""End-to-end calibration in new temporary files, including FBX reimport."""
from pathlib import Path
import json
import subprocess
import sys
import tempfile

root = Path(__file__).resolve().parents[1]
tools = root/'tools'


def run(*args):
    subprocess.run([sys.argv[1], '-b', '--factory-startup', '--disable-autoexec',
                    '--python-exit-code', '2', *args], check=True)


with tempfile.TemporaryDirectory() as tmp:
    work = Path(tmp)/'fixture'
    run('-P', tools/'fixture.py', '--', work, '--fbx')
    run('--python-expr', f"""import bpy
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.context.scene.unit_settings.system = 'METRIC'
bpy.ops.import_scene.fbx(filepath={str(work/'gate.fbx')!r})
bpy.ops.wm.save_as_mainfile(filepath={str(work/'roundtrip.blend')!r})""")
    for name, reason in [('gate',None),('narrow','mesh: width'),
                         ('extra','mesh: intrusion candidate Crate'),('roundtrip',None)]:
        dest = work/(name+'.json')
        run(work/(name+'.blend'), '-P', tools/'observe.py','--','GATE-01','R1',dest)
        p = subprocess.run([sys.executable, tools/'check.py', root/'example/gate.json', dest],
                           capture_output=True, text=True)
        result = json.loads(p.stdout)
        print(name, result, flush=True)
        if p.returncode != int(reason is not None) or (reason and reason not in result['issues']):
            raise SystemExit('unexpected calibration result: ' + name)
