# Detailed editing of a human performance

[Start](README.md) · [Recording](setup.md) · [Scene test](lab.md)

**Decide what should sound different.** “You can hear the fatigue, but the order is firm” is a question about performance. “The Keeper is behind a wall” concerns the path from the speaker to the player. Trying to solve both with one chain of effects risks losing the distinction.

## 1. Keep a way back

- **Original.** Keep the file as received. Preserve it through import, cleanup and cutting.
- **Performance.** Assemble the line from selected takes. Retain references to sources, edit points, pauses and volume envelopes.
- **Character.** Separate creative processing from repairs. Bypassing this group should reveal a recognizable, clean performance.
- **Location.** Set distance, reflections, obstructions and reverb on a separate channel. Specify what the game will handle. A reference with the room sound included can help comparisons.

Where possible, use switchable [real-time effects in Audacity](https://www.audacityteam.org/manual/effects/realtime-effects/) or track chains and sends in [REAPER](https://www.reaper.fm/userguide.php). Apply effects that rewrite samples to a copy of the region. Save a recoverable version before major edits.

## 2. Assemble a convincing performance first

1. Listen to complete takes with the preceding and following lines. Mark where the intention emerges, which word signals a change of mind and where the actor inhales. Choose a main take.
2. Replace a slip or weak word with compatible material only. Check text revision, pitch and energy, distance, room noise and the direction of the inflection. Sometimes the best replacement is a complete thought.
3. Leave handles on both sides of the cut. Find a natural pause or matching sound. Use a short crossfade to remove a click. Check the splice at normal speed without picture.
4. Retain breathing that conveys effort or fear. Remove accidental double breaths at the join. Fill an audible hole with matching room tone from the source. Avoid adding a second continuous layer of noise under the entire line.
5. Compare the meaning with the original and approved script. If the edit changes the message, emphasis or intent, return to direction. Have a human record any missing word.

**Example.** The first take delivers “Do not ring the bell” convincingly. After a pause in take two, “They will hear” sounds natural. Take both complete thoughts. Choose one breath at the join. If the first part was recorded very close to the mic and the second far away, compare with the best continuous take and request a pickup if needed.

Use the [edit list and optional local tool](preview.md) to retain boundaries and preview the splice.

## 3. Repair audible defects only

| Symptom | Trial on a copy | Stop when |
|---|---|---|
| Steady fan noise | Learn a profile from speech-free ambience. Try light reduction and audition the removed signal | You hear consonants in the removed sound or metallic warbling in the voice |
| Low hum | Find a stable frequency in the spectrum and try a narrow cut. Listen for tone changes | The voice changes but the hum barely improves |
| Single click | Locate the short defect. Use a local repair or matching section from another take | The attack or a syllable suffers |
| Air burst on p or b | Reduce the low-frequency burst only in that region. Compare with a slightly off-axis take | The start of the word loses clarity |
| Harsh sibilance | Automate the level of those syllables first. If it recurs, try frequency-selective attenuation | Speech starts to lisp or sound dull |
| Breaths too loud | Lower them by hand while preserving the next word's onset | Effort, fear or continuity disappears |
| Clipping, missing syllables, loud competing voices or severe echo | Try a different take or record in a better space | Further processing would disguise a loss of meaning |

Profile-based noise reduction mainly addresses steady background noise. Individual clicks need a different repair. See [Noise Reduction and its limitations](https://manual.audacityteam.org/man/noise_reduction.html). Natural pauses can retain room tone.

## 4. Shape tone and dynamics

- Level individual words before the compressor. If the entire sentence needs heavy leveling, check the take and mic distance first.
- Listen with the other speaker and effects present. Adjust EQ for a particular conflict. Compare before and after at similar perceived loudness.
- If weak endings get lost, try gentle compression. Set attack by listening to consonants and release by listening to pauses. Check whether background noise rises between words. Return to manual automation if needed.
- Preserve the differences between confiding, conversing and commanding. Normalizing each line independently to the same peak may erase the distance the actor conveyed.
- Check the quietest and loudest lines in the same scene and how each sits beside another voice.

## 5. Shape the character with the performer's consent

| Intent | Trial | Check |
|---|---|---|
| Exhausted Keeper | The actor conserves breath. Retain uneven pauses and support the ending by hand | Fatigue comes through and the warning is clear |
| Voice inside a helmet | Keep an intelligible core. Blend in a channel with shell coloration and a short reflection | Removing the helmet changes the enclosure while the voice stays recognizable |
| Radio | Limit bandwidth, control saturation and add a separate transmission click | The click leaves the first syllable clear. Static carries no essential information |
| Stone creature | Pair a human performance with a separate low layer of authorized stone noise. Emphasize weight as the body moves | The actor still controls consonants and pauses. Speech remains audible |
| Large empty hall | Add early reflections and a longer decay separately to the clean signal. Vary the balance with distance | Nearby speech stays clear and changes plausibly behind a door |

Before deliberately changing pitch, duration or formants, establish the scope of consent and the creative goal. Test conventional processing on a copy of a short line. Reduce it if vowels sound strange, the voice wavers or the performer loses their identity. Never reshape a person to sound like someone else.

## 6. Match picture and action

Record the time origin, frame rate and picture revision. Mark the first visible lip motion, key lip closures, stressed syllables, gestures, object contact and the ending. Give the physical contact that produces an impact its own marker. Decide separately whether the scene should model sound propagation delay.

If a line exceeds its window, move the whole line within the allowed range first, then adjust pauses. Next, consider small changes in tempo on individual sections while preserving pitch. If diction suffers, agree on revised text, a new take, an earlier trigger or an animation change. Recheck subtitles and facial animation after every duration change.

In the lab example at 24 fps, the listener should understand the warning before frame 36 from the start of the shot, or 1.5 seconds. Recognition at frame 42 is 0.25 seconds late. Find what can begin earlier. The whole performance need not be sped up by that amount.

## 7. Deliver an editable result

Save the main take, map of replacements, effect settings and automation. Export the clean edit, approved character voice and in-scene reference when different recipients need them. Send only required outputs to the game. If the game supplies reflections, leave them out of the voice export. Check for clipped tails and tails that mask the next line.

Open the export in a blank session. Verify ID, language, start, end, duration, channels, text revision and synchronization after final encoding. Continue with the [scene listening test](lab.md).
