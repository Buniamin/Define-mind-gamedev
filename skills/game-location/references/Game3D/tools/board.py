"""Read-only preflight for one frozen wave. No locks or job dispatch."""
import json
import sys
import unicodedata
from check import read, require


def key(s):
    require(isinstance(s, str) and s and s.strip() == s, 'empty or padded key')
    require(not any(ch in s for ch in '\\:*?[]') and all(
        p not in ('', '.', '..') and p == p.strip() for p in s.split('/')), 'unsafe path ' + s)
    return unicodedata.normalize('NFC', s).casefold()


def inspect(b):
    key(b['base'])
    key(b['interface'])
    cap, reserve = b['capacity'], b['reserve']
    require(cap.keys() == reserve.keys(), 'missing reserve')
    left = cap.copy()
    def consume(cost):
        for k, v in cost.items():
            require(k in left and type(v) is int and v >= 0 and type(left[k]) is int,
                    'invalid resource ' + k)
            left[k] -= v
            require(left[k] >= 0, 'over budget: ' + k)
    consume(reserve)
    jobs = {}
    used = {}
    owners = set()
    checks = set()
    for j in b['jobs']:
        i = j['id']
        key(i)
        require(i not in jobs and j['base'] == b['base'], 'duplicate or stale ' + i)
        jobs[i] = j
        owner = key(j['owner'])
        require(j['state'] in ('ready','active','submitted','accepted','hold'), 'state ' + i)
        require(all(type(j[k]) is list for k in ('after','writes','claims')), 'lists ' + i)
        require(type(j.get('review',False)) is bool, 'review flag')
        if j.get('review'):
            require(not (j['writes'] or j['claims'] or j['cost']), 'review writes ' + i)
            checks.add(owner)
        else:
            require(j['writes'] and j['claims'], 'missing scope ' + i)
            owners.add(owner)
        if j['state'] in ('submitted','accepted'):
            key(j['delivery'])
        consume(j['cost'])
        for field in ('writes','claims'):
            for raw in j[field]:
                path = field + '/' + key(raw)
                require(path not in used, 'collision: ' + path)
                used[path] = i
    require(jobs and checks and not owners & checks, 'independent review required')
    for path in used:
        chunks = path.split('/')
        for n in range(2,len(chunks)):
            require('/'.join(chunks[:n]) not in used, 'overlapping scope ' + path)
    todo = set(jobs)
    waves, eligible = [], []
    while todo:
        wave = sorted(i for i in todo if not set(jobs[i]['after']) & todo)
        require(wave, 'cycle: ' + str(sorted(todo)))
        for i in wave:
            j = jobs[i]
            require(set(j['after']) <= jobs.keys(), 'unknown predecessor ' + i)
            ok = all(jobs[a]['state'] == 'accepted' for a in j['after'])
            require(ok or j['state'] in ('ready','hold'), 'premature start ' + i)
            if ok and j['state'] == 'ready':
                eligible.append(i)
        waves.append(wave)
        todo.difference_update(wave)
    covered = {i for i,j in jobs.items() if j.get('review')}
    for wave in reversed(waves):
        for i in wave:
            if i in covered:
                covered.update(jobs[i]['after'])
    require(covered == jobs.keys(), 'unreviewed jobs: ' + str(sorted(jobs.keys()-covered)))
    return dict(waves=waves, eligible=eligible, unassigned=left)


if __name__ == '__main__':
    try:
        require(len(sys.argv) == 2, 'usage: python3 tools/board.py board.json')
        print(json.dumps(inspect(read(sys.argv[1])), indent=2))
    except (ValueError, TypeError, KeyError, OSError, AttributeError) as e:
        print('BLOCKED:', e)
        sys.exit(2)
