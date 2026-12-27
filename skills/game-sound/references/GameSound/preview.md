# Giving the creator two versions from their own takes

[Editing](edit.md) · [Scene test](lab.md)

Technical appendix for the agent. The creator needs only a choice between an uninterrupted performance and an edit. If recordings are missing, leave the test open. Never invent or synthesize the voice.

## Requirements

The performer supplied two readings of one approved text and authorized editing. Listen to both recordings. Check words, pauses, background, distance and character. Make sure a splice would preserve the meaning. If only one take works well, keep it intact.

A small [local Python 3.9+ script](tools/assemble.py) assembles one draft WAV from preselected regions. It needs no third-party modules. It has no microphone, network, take selection or speech generation functions. It may use a system temporary file for large segments. Supply standard uncompressed 16- or 24-bit PCM WAV files, mono or stereo, with matching bit depth, channel count and sample rate. For incompatible formats prepare suitable copies in an editor and leave the protected originals in place.

## Edit list

Copy the [example](forms/cuts.example.json) as cuts.json alongside the two working WAV files. Use one list per language version of the line. Supply file names without paths. Times are integer milliseconds from the start of the corresponding file. Each region includes its start and excludes its end. Coordinates round to the nearest audio frame.

| Take | Start | End | Overlap with previous |
|---|---:|---:|---:|
| keeper_take01.wav | 400 | 1830 | 0 |
| keeper_take02.wav | 1650 | 3010 | 40 |

Replace these illustrative boundaries after listening. The first segment lasts 1430 ms and the second 1360 ms. The second starts 40 ms before the first ends. The result lasts 2750 ms. During the overlap the first level falls linearly as the second rises. Move the boundaries if the overlap cuts through a word.

## Run the test

From a working copy of GameSound, replace work with the actual working directory. Use a new output name on every write.

```sh
python3 -B tools/assemble.py work/cuts.json
python3 -B tools/assemble.py work/cuts.json --write work/keeper_edit01.wav
```

The first command reads the list and headers without writing. Audio integrity remains unchecked. The second reads the selected regions, creates a new file, reopens it and verifies duration and access to the last audio frame. Withhold any failed result. Correct the input and repeat under a fresh name. A disk failure can leave an incomplete copy.

The built-in test `python3 -B tools/test_assemble.py` uses temporary numerical data. Use an editable session for custom fades, breaths, ambience and timbre.

Compare the complete take and the splice at similar perceived loudness. Listen across the join without picture, then restore the image. Ask which version makes the attempt to stop someone feel more compelling. If the room or intonation changes audibly at the join, return to a complete phrase or record a pickup.
