"""Create an empty workspace with a private copy of the guide. No overwrite."""
import argparse
from pathlib import Path
import re
import shutil

ROOT = Path(__file__).resolve().parents[1]


def scaffold(dest, zones):
    dest = Path(dest).resolve()
    base = ROOT
    if ROOT.parent.name == 'references' and (ROOT.parents[1]/'SKILL.md').is_file():
        base = ROOT.parents[1]
    if base == dest or base in dest.parents:
        raise ValueError('Choose a new folder outside the skill and Game3D')
    if not zones or any(not re.fullmatch('[A-Z][A-Z0-9_-]{0,39}',z) for z in zones):
        raise ValueError('Expected uppercase zone IDs, e.g. AREA-01')
    if len(set(zones)) != len(zones):
        raise ValueError('Duplicate zone ID')
    items = ('README.md','START.md','index.md','verification.md','lab.md','team.md',
             'pipeline.md','unity.md','templates','methods','tools','example','tests','visual')
    for name in items:
        if not (ROOT/name).exists():
            raise FileNotFoundError('Incomplete guide: ' + name)
    dest.mkdir(exist_ok=False)
    docs = dest/'Guide'
    docs.mkdir()
    # Keep the notice with the copy of the guide, outside the game's own files.
    notice = base/'LICENSE'
    if notice.is_file():
        shutil.copyfile(notice,docs/'LICENSE')
    for name in items:
        src = ROOT/name
        if src.is_dir():
            shutil.copytree(src,docs/name,ignore=shutil.ignore_patterns('__pycache__','*.pyc','.DS_Store'))
        else:
            shutil.copyfile(src,docs/name)
    for name in ('brief','release','LOCATION_3D_MODEL'):
        shutil.copyfile(docs/'templates'/(name+'.md'),dest/(name+'.md'))
    rows = []
    for zone in zones:
        folder = dest/'Zones'/zone
        folder.mkdir(parents=True)
        for sub in ['Source','Delivery','Evidence']:
            (folder/sub).mkdir()
        for item in ('job','interface'):
            template = (docs/'templates'/(item+'.md')).read_text(encoding='utf-8')
            text = template.replace('](../','](../../Guide/')
            (folder/(item+'.md')).write_text(text,encoding='utf-8')
        rows.append(f'| {zone} | [Work order](Zones/{zone}/job.md) | [Interface](Zones/{zone}/interface.md) |')
    (dest/'README.md').write_text("""# Game workspace

Use the creator's answers to complete the [brief](brief.md) and [location record](LOCATION_3D_MODEL.md).
See the [task guide](Guide/START.md) when assigning work and the [acceptance checklist](release.md) when reviewing a build.
Guide contains examples. Its measurements apply only to the test scene.
In each zone, keep editable files in Source, assembly versions in Delivery and supporting records in Evidence.
Give each shared interface one owner. Send everyone else a link.

| Zone | Assignment | Boundary |
|---|---|---|
"""+'\n'.join(rows)+'\n',encoding='utf-8')


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('directory')
    parser.add_argument('zones',nargs='+')
    args = parser.parse_args()
    try:
        scaffold(args.directory,args.zones)
    except (ValueError,OSError) as e:
        parser.error(str(e))
