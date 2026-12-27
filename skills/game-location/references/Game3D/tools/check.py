"""Compare observations in native axes to a static opening contract. Python 3.9+."""
import argparse
import json
import math
import sys
from pathlib import Path


def require(condition, message):
    if not condition:
        raise ValueError(message)


def unique(pairs):
    result = {}
    for k, v in pairs:
        require(k not in result, 'duplicate JSON key: ' + k)
        result[k] = v
    return result


def read(path):
    return json.loads(Path(path).read_text(encoding='utf-8-sig'), object_pairs_hook=unique)


def number(x):
    require(type(x) in (int, float) and math.isfinite(x), 'invalid numeric value')
    return x


def box(points, unity=False):
    require(isinstance(points, list) and len(points) == 2, 'two corners required')
    result = []
    for p in points:
        require(isinstance(p, list) and len(p) == 3, 'three coordinates required')
        x, y, z = map(number, p)
        result.append((x, z, y) if unity else (x, y, z))
    require(all(a < b for a, b in zip(*result)), 'empty or inverted box')
    return result


def verify(c, data):
    require(data['frame'] in ('BLENDER', 'UNITY'), 'unknown axes')
    unity = data['frame'] == 'UNITY'
    require(c['unit'] == data['unit'] == 'm', 'expected metres')
    for k in ('revision', 'id'):
        require(isinstance(c[k], str) and c[k].strip() and data[k] == c[k], 'stale ' + k)
    require(isinstance(data['source'], str) and data['source'].strip(), 'missing source')
    require(isinstance(data['items'], list) and isinstance(data['issues'], list), 'bad report')
    tol, w, h = (number(c[k]) for k in ('coordinate_tolerance', 'min_width', 'min_height'))
    y0, y1 = map(number, c['depth'])
    require(0 <= tol < min(w,h,y1-y0)/2, 'invalid thresholds')
    nominal = {k: box(v) for k, v in c['boxes'].items()}
    require(set(nominal) == {'Floor','West','East','Lintel'}, 'expected four reference boxes')
    limits = {k: number(c['inward_limit'][k]) for k in ('West','East')}
    free = nominal['East'][0][0] - nominal['West'][1][0]
    require(min(limits.values()) >= 0 and free - sum(limits.values()) >= w,
            'overcommitted width')
    failures = list(data['issues'])
    layers = {'mesh': {}}
    if unity:
        require(data['probes'] == 9, 'incomplete Unity probe series')
        layers['solid'] = {}
    for item in data['items']:
        name, kind = item['name'], item['kind']
        require(kind in layers and isinstance(name, str) and name, 'bad item')
        require(name not in layers[kind], 'duplicate instance: ' + name)
        layers[kind][name] = box([item['lo'], item['hi']], unity)
    results = {}
    for kind, found in layers.items():
        def check(ok, reason):
            if not ok:
                failures.append(kind + ': ' + reason)
        for name in sorted(set(found) ^ set(nominal)):
            check(False, ('extra ' if name in found else 'missing ') + name)
        if not nominal.keys() <= found.keys():
            continue
        for name, pair in nominal.items():
            for i, corner in enumerate(pair):
                for axis, target in enumerate(corner):
                    diff = found[name][i][axis] - target
                    if axis == 0 and (name, i) in [('West',1),('East',0)]:
                        inward = diff if name == 'West' else -diff
                        check(-tol <= inward <= limits[name] + 1e-7, name + ' allocation')
                    else:
                        check(abs(diff) <= tol, f'{name} corner {i} axis {axis}')
        floor, west, east, top = (found[n] for n in ('Floor','West','East','Lintel'))
        left, right = west[1][0], east[0][0]
        ground, ceiling = floor[1][2], top[0][2]
        width, height = right-left, ceiling-ground
        check(width >= w, 'width')
        check(height >= h, 'height')
        for name in nominal:
            lo, hi = found[name]
            check(lo[1] <= y0 and hi[1] >= y1, name + ' depth')
            if name in ('Floor','Lintel'):
                check(lo[0] <= left and hi[0] >= right, name + ' span')
            else:
                check(abs(lo[2]-ground) <= tol and abs(hi[2]-ceiling) <= tol, name + ' joint')
        for name in found.keys() - nominal.keys():
            lo, hi = found[name]
            if all(a < d and b > c0 for a,b,c0,d in zip(lo,hi,(left,y0,ground),(right,y1,ground+h))):
                check(False, 'intrusion candidate ' + name)
        results[kind] = dict(width_m=width, height_m=height, width_margin_m=width-w,
                             height_margin_m=height-h)
    if unity:
        for name in nominal.keys() & layers['mesh'].keys() & layers['solid'].keys():
            differences = [abs(m-s) for a,b in zip(layers['mesh'][name], layers['solid'][name])
                           for m,s in zip(a,b)]
            if max(differences) > tol:
                failures.append('mesh/solid mismatch: ' + name)
    return dict(id=c['id'], revision=c['revision'], source=data['source'], frame=data['frame'],
                scope='static world AABB + nine physics samples' if unity else 'static world AABB only', result='FAIL' if failures else 'PASS',
                measurements=results, issues=failures)


if __name__ == '__main__':
    p = argparse.ArgumentParser()
    p.add_argument('contract')
    p.add_argument('report')
    args = p.parse_args()
    try:
        result = verify(read(args.contract), read(args.report))
    except (KeyError, ValueError, TypeError, OSError, AttributeError, OverflowError) as e:
        print(json.dumps(dict(result='INVALID', reason=str(e))))
        sys.exit(2)
    print(json.dumps(result, ensure_ascii=False, indent=2))
    sys.exit(int(result['result'] != 'PASS'))
