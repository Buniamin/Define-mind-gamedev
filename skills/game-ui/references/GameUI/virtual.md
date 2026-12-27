# Virtual completion of a game interface

[Start](README.md) · [Introduction](intro.md) · [Saves](saves.md) · [Settings](settings.md) · [Sandbox](lab.md)

**Imagine that the game has shipped.** Someone installs it in the evening, plays for ten minutes, leaves before finishing a task and opens it on a different display a week later. Walk through the journey from that person’s point of view. Each time you have to invent a response from the game, identify the missing component.

> Last time I changed a button, left my character by the window and quit. Now I’m using a different screen. Will I see the prompt, recognize my story and continue with the same move?

This reveals four dependencies. The display reports supported modes. The profile stores the binding. A save restores the world. The introduction and journal show the action from the current layout. Continue needs all four to work.

## How to find gaps

Start with an empty profile. Then imagine the game all the way through the final credit and trace the path backward. For every promise, ask **how the interface knows**, **what the choice will change** and **how players can recover from a mistake**. Record unanswered questions. Let the sandbox try one plausible response at a time.

| Moment in the finished game | What might be missing | What to show the player | Tower of Silence 0.2 coverage |
|---|---|---|---|
| First interactive frame | Active profile, language, size, contrast, sound and input device before the opening sequence | An obvious way to fix a setting before the first meaningful line | Two profiles and settings before entry. The menus in this edition are in English. |
| Looking for an earlier game | Checking, empty, unreadable and unknown-version states | An accurate waiting status, a way to retry or another save | Slow save check, Settings while waiting, an error, retry and different answers for two profiles. |
| Starting over | Distinct actions for starting a game, using a fresh slot and clearing history | Exactly what will be replaced and when | A warning about the next autosave. |
| Meeting the world | Introduction, skip, replay, safe practice and handover of control | A spoiler-free objective, the active button and a clear first result | Before the tide, the beacon, entering the hall and replaying from Pause. |
| Changing the rules | Preference storage, device capabilities, a preview before applying and a way back | What changed, for whom and for how long | Seven categories, comparison, display test and cancellation. |
| Testing the layout | Controls before applying, movement boundaries and a button assigned to two actions | Safe practice that preserves progress | Four directions and an interaction on a 5 × 5 grid, with keyboard and on-screen gamepad layouts. |
| Taking a break | What stopped time, what receives input and where to reconnect the device | The pause boundary, active layout and a way to resume when ready | Pause, journal, loss of focus and simulated gamepad disconnection. |
| Saving | When state is captured, occupied slots, write result and previous version | Exactly what will return tomorrow and which point is protected | A separate autosave, three manual slots, backups and simulated write failure. |
| Returning | Selected playthrough, when and where it last opened, and a short familiar objective | A recognizable point and a way to choose another | Continue remembers the selection. The newest point may be elsewhere. |
| Changing devices | Requested mode, available display and personal preferences | A temporary fallback and the conditions for restoring the original | A handheld display that preserves the previous large display mode. |
| Versions diverge | Network state, partial reads, backups and compatibility | Comparable options with no silent overwrites | Four separate practice scenarios. |
| Failing | Death, restarting a stage, last safe point and a chance to adjust conditions | Where the next attempt begins and what the player loses | This short scene has no death. Test when mistakes have a cost. |
| Finishing the game | Outcome, credits, postgame state, another attempt, exit and relaunch | What Continue means after the ending | Two local outcomes and a way out. The full game’s ending is still open. |

For online play, add invitations, waiting for a group, disconnection, return and the host leaving. For each platform, establish who chooses the user, how to quit and which screens are required. Include content rights, permissions, consent, purchases, downloadable chapters and mods only where the corresponding features exist. Give the creator **one** significant choice at a time.

## Six steps adapted from method A06

In engineering method A06, the effect a missing component has on the system stands in for the component itself. Here the effect is a response from a device, the world, storage or a person. You can use the same reasoning without scene geometry.

1. **Name the question and the boundary.** For example, “Will loading an older chapter bring back the old controls?” Specify the player, starting place, data owner and observable result. In this trial, the chapter owns the location and the profile owns the controls.
2. **Find the smallest useful substitute.** An old save at the entrance and an active F binding are enough. If timing changes the decision, add separate “still checking”, “found” and “error” responses. Only a successful check can establish that the list is empty.
3. **Keep the data separate.** Record a case ID, version, source, value and unit, assumptions and unknowns. Use `null` or a distinct status for an unknown. In the sandbox the [catalog](demo/catalog.js) owns the settings. The [records](demo/records.js) own player data and special cases.
4. **Connect both sides.** Describe the request, reply and failure outcome. The menu requests a save, storage confirms it and the main menu updates the return point. On error, keep the live game and previous point. A second press while waiting must not start a duplicate operation. Check that a late response belongs to this player and this attempt.
5. **Act out the alternatives.** Take the ordinary route first, then change one condition. Go back, interrupt, retry, close the game and open it again. Decide in advance which difference matters. If an unknown condition changes the result, show the creator both consequences.
6. **Replace the simulated response with the real one.** Keep the same starting state, actions and criteria. Each fact has one source in a given run. Remove forced responses wherever the game is connected. Repeat when the save format, rules, device or layout changes.

**Keep the full scope of the menu even before an engine is available.** To decide what a screen needs and how it behaves, agree on the response the finished game would give. Comparing frame time, loudness or loading speed takes a separate measurement. Leave those numbers open until measured.

## Three trials that exercise connections in both directions

| Question | Supply this condition | What the player does | What must survive |
|---|---|---|---|
| Can players see the scene after changing displays? | The large display supports 2560 × 1440. The handheld offers only 1280 × 720 at 60 Hz in SDR. | Apply the first mode, change the test condition, adjust audio and return to the large display. | The previous large display mode and the new volume. A temporary limit must preserve the preference. |
| Can players trust Continue? | The Keeper has a newer point at the bell and an earlier one at the entrance. | Explicitly load the earlier save, exit without advancing and launch again. | The entrance stays selected. The point at the bell stays available. |
| Does the introduction still help after rebinding? | F already controls the lantern. The lesson knows the Interact action. | Swap E and F. Use F in practice and in the hall, then replay from Pause. | The prompt matches the action. Replay leaves the character in place, keeps the clock stopped and creates no save. |

Check the reverse path too. Cancel the swap and the lesson keeps E. Let the display timer expire and the volume change stays in the draft. Inspect a copy without opening it and the active story stays the same.

## Short assignment for an agent

Fill in only what affects the decision. Update the existing entry if the case already exists.

```text
Case and version — UI-RETURN-02, sandbox 0.2
Player question — Which story will open tomorrow?
Outside — Profile storage. Inside — Selection, caption and loading.
Source — Keeper, m1 and auto in demo/records.js.
Trial assumption — Local access. Response time unknown.
Actions — Select m1, load, exit and choose Continue again.
Expected — At the entrance. The autosave at the bell is still available.
Failure — A read error preserves both versions and the way back.
Observed / creator’s decision / when to repeat — Complete after the trial.
```

Finish with a familiar situation, a choice and its consequences. For example, “You opened an older chapter. Tomorrow, should we continue there or go back to the furthest point you reached? I’d keep the one you chose.” The team maintains the component list and technical connections.
