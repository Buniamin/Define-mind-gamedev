# Mixing the score · a practical guide

[Workflow](README.md) · [Sources](research.md) · [In-game test](lab.md)

**The listener should notice the intended shift in attention.** First a distant voice stands out. The first bell strike draws attention away from it. Then the sound of the hall opens up. All three events can happen with little change in overall loudness.

## 1. Plan what should be audible before recording

Trace the listener's journey through the piece. At each turn identify the lead part, essential support, background and what needs to make room. Decide what the performer does or which game event ends the phrase. Give parts different degrees of prominence.

| Moment | Foreground | Background | How attention shifts |
|---|---|---|---|
| Entering the hall | Footstep and its reflection | Air in the room | Delay the entrance of the music |
| Waiting | Low sustained tone | Occasional quiet responses | Gradually open up the midrange |
| First strike | Attack of the bell | Fading low voice | Let the voice finish its phrase early when the event is predictable |
| Answer | Choir | Bell decay | Bring the choir in after a distinct attack |
| Danger | Short warning | Musical pulse | Make room in the competing group when the warning actually sounds |

If the player determines when an event occurs, specify an entry condition in place of a fixed time. Prepare a version for an unexpected entrance. Music can wait for a phrase boundary. Deliver urgent warnings on time.

## 2. Establish a starting balance

1. Save a working version. Choose three short passages covering the quietest moment, the densest moment and a change of lead.
2. Identify the tracks that already contain room acoustics and the effects built into the source tone. Check inputs and groups for overload. Leave headroom for all layers allowed to play together.
3. Balance the supporting parts by level first. Add the lead voice. Bring in the rest one group at a time. Listen for what becomes clearer and what disappears.
4. Temporarily bypass decorative processing if it hinders diagnosis. Retain effects essential to the instrument's identity. Print a reference before making further edits.
5. Listen quietly and in mono. If the melody disappears, trace it to balance, masking or cancellation between channels. Return to the target format for the final decision.

## 3. Resolve conflicts at the source

When two parts are hard to tell apart, examine their musical roles first. Change one factor per trial.

| What you hear | Check first | Possible edit | Preserve |
|---|---|---|---|
| Lead gets lost in accompaniment | Parts sharing its register, attack and rhythm | Drop a doubling, move the supporting part, change articulation or add a rest | Character of the lead |
| Bass and drums rumble together | Note lengths, decays, overlapping attacks, low end in room channels | Separate accents, shorten decay, rebalance low registers | Weight and pulse |
| Solo instrument sounds pasted on | Mic perspective and amount of early reflection | Match close and distant perspectives, then choose a shared space | Clarity of the onset |
| Choir turns into a blur | Consonant timing, phrase endings and tails from previous sounds | Coordinate articulation, clear space at endings, reduce sends on selected parts | Sense of ensemble |
| A part vanishes in mono | Polarity, timing differences and stereo wideners | Compare mics singly and in pairs, bypass the widener | Tone and stable placement |
| Climax sounds flat | Contrast left before it and constant limiter activity | Thin the preceding passage and restore performance dynamics | Energy of the climax |
| Music dips audibly on every word | Which group masks speech and how quickly level recovers | Duck only the competing group and adjust the release envelope | Rhythm and continuity of the phrase |

Bring all tracks back after each change. Soloing helps diagnose the cause. Make the decision in the context of the full piece.

## 4. Put the musicians in one space

Place sources across the stereo field and in depth. Decide which should feel close. Check the seating already recorded in a virtual orchestra. Panning pre-positioned sections again can upset the balance. Compare close, main and distant microphones where available.

Match direct sound, early reflections and late decay. When combining dry instruments with hall recordings, tailor the amount of shared room sound to each source. Check short and sustained sounds. Settings that suit sustained choir may obscure the rhythm of plucked strings. See the [Spitfire Audio walkthrough](https://www.spitfireaudio.com/en-eu/pages/mixing-orchestral-samples).

For an in-world source, decide who controls the acoustics. If the game changes reflections by room, prepare a version that allows this. Compare crossing a doorway with and without baked-in ambience. Retain the source's natural character. For underscore, decide separately whether walls should affect it at all.

## 5. Follow the sound through the entire form

- **Timbre.** Adjust the spectrum in context when needed. Choose frequencies for the specific conflict. A band can serve different instruments at different moments.
- **Dynamics.** Check performance and level automation first. Give compression a specific purpose. Compare attacks, breathing and endings at similar perceived loudness.
- **Movement.** Automate changes of lead, pauses, depth and accents. Compare the start and end of a long section. Check whether processing the climax erased a quiet detail elsewhere.
- **Mix bus.** Check that bus processing preserves the intended relationships among choir, drums and bass. Save a version before final processing. Fix buried parts in the mix before mastering.

## 6. Prepare for separate playback

Use the [mix and stem delivery record](templates/mix-stems.md) to preserve the export settings, dependencies and results when needed.

A stem is an agreed group of sounds, such as all strings. A game layer is music that can be switched on independently. A layer may contain several stems. A single stem may make little musical sense on its own.

1. Export a full reference mix. For groups in one synchronized cue, share the start, sample rate, grid and agreed boundaries. Specify separate rules for intros, loops, exits and tails.
2. Identify where shared reverbs, delays and bus processing live. Include each return once. For processing driven by a neighboring group, preserve the control signal or reproduce the dependency in the game.
3. Recombine the stems in a clean session at the original gains. Avoid independent normalization. Compare the sum with the reference. For a repeatable linear chain, invert the polarity of one copy and listen to the residual.
4. A common compressor or limiter reacts to the sum. Processing each group separately can sound different. If the sum diverges, inspect shared processing, latency, randomness and tails. Choose where nonlinear processing runs and audition every allowed combination.
5. Listen after the actual format conversion. Check the loop seam, initial attack, remaining tail and densest transition.

## 7. Record the scope of the result

Record the listener's impression, audible defect and measurement separately. Compare versions using the same scenario, device, settings and interval. Report integrated loudness in LUFS and true peak in dBTP when measured. For a short event, also examine local dynamics. [ITU-R BS.1770](https://www.itu.int/rec/R-REC-BS.1770/en) describes measurement methods. Choose loudness targets for the project and delivery conditions.

Limit a track measurement to that track. For a changing scene include the route, duration, events, active layers and settings. A meter cannot tell you whether the listener recognized danger in time. That takes a [behavioral test](lab.md).
