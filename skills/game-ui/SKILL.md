---
name: game-ui
description: Design and test game menus, first launch, tutorials, pause and resume, settings, input remapping, saves, recovery and accessible navigation. Use for player journeys, missing interface states or a reversible trial in the Tower of Silence browser sandbox. Not for gameplay logic with no interface or player-state question.
license: MIT
---

# Follow a player into the game and back

1. Imagine the game has shipped. Use [virtual completion](references/GameUI/virtual.md) to find one decision the player has no way to make yet. Identify who owns the answer. Simulate one plausible response and a failure. Keep simulated and observed behavior distinct.
2. Check the project and the [task guide](references/GameUI/README.md). Read only the section needed. Ask one question if it changes the result. “You opened an earlier chapter. Tomorrow, should Continue open that chapter or the furthest one you reached?” Offer a reversible choice and show its effect.
3. Use the [sandbox](references/GameUI/demo/index.html) and one [trial](references/GameUI/lab.md) when helpful. Give the player a goal without naming the button. Keep expected outcomes with the reviewer. Test the first action, cancellation, focus on return and the next launch. Never use real saves for destructive trials.
4. Before editing, check the baseline. Keep installed resources intact and use a working copy for changes. Follow the [handoff sheet](references/GameUI/handoff.md) for shared work. Give each source one editor. Generate the catalog and standalone page from their sources.
5. Repeat the route on the assembled build where possible. Check a narrow window, larger text and a second input method when relevant. Use the [test record](references/GameUI/evidence.md) to distinguish browser behavior from device, engine and player checks.

Return the proposed player journey or edited interface and its test record. Report the choice, what stayed intact and what remains untested. Mark any mismatch between promised and actual pause or save behavior before extending the change to other scenes.
