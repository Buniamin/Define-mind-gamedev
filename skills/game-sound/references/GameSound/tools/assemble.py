"""Local preview of one manually chosen dialogue edit. Standard PCM WAV only."""
import argparse
from contextlib import ExitStack
import json
from pathlib import Path
import sys
import shutil
import tempfile
import wave


def require(test, message):
    if not test:
        raise ValueError(message)


def unique(pairs):
    result = {}
    for key, value in pairs:
        require(key not in result, 'duplicate key: ' + key)
        result[key] = value
    return result


def frames(ms, rate):
    require(type(ms) is int and ms >= 0, 'expected nonnegative integer milliseconds')
    return (rate * ms + 500) // 1000


def read_frames(reader, count, stride):
    data = reader.readframes(count)
    require(len(data) == count * stride, 'truncated audio')
    return data


def crossfade(a, b, width, channels):
    """Linear amplitude. Input and output are interleaved signed little-endian PCM."""
    require(len(a) == len(b), 'inconsistent overlap')
    stride = width * channels
    length = len(a) // stride
    require(length >= 2, 'overlap is too short')
    result = bytearray()
    for offset in range(0, len(a), width):
        fraction = (offset // stride) / (length - 1)
        x = int.from_bytes(a[offset:offset+width], 'little', signed=True)
        y = int.from_bytes(b[offset:offset+width], 'little', signed=True)
        result.extend(round(x * (1 - fraction) + y * fraction).to_bytes(width,'little',signed=True))
    return bytes(result)


def inspect_plan(path, stack):
    plan = json.loads(path.read_text(encoding='utf-8-sig'), object_pairs_hook=unique)
    require(type(plan) is dict and set(plan) == {'cuts'}, 'expected cuts only')
    require(type(plan['cuts']) is list and plan['cuts'], 'empty cuts')
    fmt = None
    entries = []
    for cut in plan['cuts']:
        require(type(cut) is dict and set(cut) == {'file','start_ms','end_ms','overlap_ms'},
                'check fields in cut')
        name = cut['file']
        require(isinstance(name, str) and name.lower().endswith('.wav') and
                not any(x in name for x in ('/',chr(92),':',chr(0))), 'use local WAV names only')
        src = path.parent / name
        require(not src.is_symlink() and src.is_file(), 'expected a regular local file: ' + name)
        reader = stack.enter_context(wave.open(str(src),'rb'))
        current = (reader.getframerate(),reader.getsampwidth(),reader.getnchannels())
        rate,width,channels = current
        require(rate > 0 and width in (2,3) and channels in (1,2)
                and reader.getcomptype() == 'NONE', 'expected mono/stereo 16/24-bit PCM')
        require(fmt is None or fmt == current, 'formats differ, prepare aligned copies')
        fmt = current
        start, end, overlap = (frames(cut[k],rate) for k in ('start_ms','end_ms','overlap_ms'))
        require(0 <= start < end <= reader.getnframes(), 'range outside source: ' + name)
        require(overlap == 0 or overlap >= 2, 'overlap too short')
        require(overlap < end - start, 'overlap consumes current cut')
        if entries:
            _, _, previous, incoming = entries[-1]
            require(overlap + incoming < previous, 'overlap consumes previous cut')
        else:
            require(overlap == 0, 'first overlap must be zero')
        entries.append((reader, start, end - start, overlap))
    return fmt, entries


def assemble(path, output=None):
    path = Path(path).absolute()
    with ExitStack() as stack:
        (rate,width,channels), entries = inspect_plan(path, stack)
        stride = width * channels
        total = sum(length - incoming for _,_,length,incoming in entries)
        require(total * stride <= 0xffffffff - 36, 'too large for standard WAV')
        report = dict(rate_hz=rate,bits=width*8,channels=channels,cuts=len(entries),
                      frames=total,duration_s=total/rate)
        if output is None:
            report['mode'] = 'plan only'
            return report
        dest = Path(output)
        require(dest.suffix.lower()=='.wav','choose a new .wav file')
        pending = b''
        require(not dest.exists(), 'output already exists')
        # Validate the assembled audio before creating the destination.
        with tempfile.SpooledTemporaryFile(max_size=8*1024*1024) as raw:
            with wave.open(raw,'wb') as writer:
                writer.setparams((channels,width,rate,total,'NONE','not compressed'))
                for i, (reader,start,length,incoming) in enumerate(entries):
                    outgoing = entries[i+1][3] if i+1 < len(entries) else 0
                    reader.setpos(start)
                    if incoming:
                        first = read_frames(reader,incoming,stride)
                        writer.writeframesraw(crossfade(pending,first,width,channels))
                    remaining = length - incoming - outgoing
                    while remaining:
                        chunk = min(remaining,16384)
                        writer.writeframesraw(read_frames(reader,chunk,stride))
                        remaining -= chunk
                    pending = read_frames(reader,outgoing,stride)
                require(writer.tell() == total, 'unexpected output length')
            raw.seek(0)
            with wave.open(raw,'rb') as check:
                require((check.getnframes(),check.getframerate(),check.getnchannels(),
                         check.getsampwidth()) == (total,rate,channels,width), 'header mismatch')
                check.setpos(total-1)
                read_frames(check,1,stride)
            raw.seek(0)
            with dest.open('xb') as out:
                shutil.copyfileobj(raw,out)
        with wave.open(str(dest),'rb') as check:
            require(check.getnframes()==total, 'output frame count mismatch')
            check.setpos(total-1)
            read_frames(check,1,stride)
        report.update(mode='preview',file=dest.name)
        return report


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('plan',type=Path)
    parser.add_argument('--write',type=Path,metavar='NEW.wav')
    args = parser.parse_args()
    try:
        print(json.dumps(assemble(args.plan,args.write),ensure_ascii=False,indent=2))
    except (ValueError,TypeError,EOFError,OSError,wave.Error,OverflowError) as exc:
        print('STOP:', str(exc) or 'unreadable input', file=sys.stderr)
        sys.exit(2)
