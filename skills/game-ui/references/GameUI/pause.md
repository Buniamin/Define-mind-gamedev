# Pause and what waits for a player who steps away

[Start](README.md) · [Settings](settings.md) · [Input](navigation.md) · [Tests](lab.md)

**First question for the creator.** “I raised the hammer over the bell and went to answer the door. What will the hall be like when I come back?” Restate the answer as a promise you can test. If players remain in danger while a menu is open, warn them before the first dangerous moment and on the screen itself.

## Name the screen precisely

| Mode | Player-facing label | What the implementer needs to know |
|---|---|---|
| Single player with a full stop | “Pause · Time stopped” | Every source of change that could affect the outcome stopped at the same moment. |
| Single player with a live world | “Menu · Game continues” | The risk and route back are visible. Where possible, provide a safe way to step away outside danger. |
| Co-op with a group decision to pause | “Waiting for others”, then “Paused for everyone” only after confirmation | Who decides and what happens on refusal, departure and resumption. |
| Server match | “Menu · Match in progress” | The server owns time. The consequences of joining, idling and leaving are known. |
| Shared screen in one room | “Paused for everyone” or “Player 2 menu” | Players can tell whose inputs are accepted, whose profiles change and who keeps playing. |

[Minecraft Bedrock](https://www.minecraft.net/en-us/article/bedrock-pause-feature-support) describes pausing from the menu in single player and what changes when a friend joins. In your game, test **a mode change while the menu is already open**. If the world starts running again, change the wording immediately, give a clear signal through multiple channels and review which actions are available. The scene name alone cannot tell you the current state.

## What stops in the single-player hall

| System | On entry and while Settings is open | On exit |
|---|---|---|
| Physics, enemies and arm animation | Save phase, velocities and contact in progress. Stop advancing the world. | Take the next step from the same state. Never feed the entire paused duration into one simulation step. |
| Timers, scripts, damage and timed decisions | Retain time remaining. Check delayed events outside the main game loop. | Nothing expires during the menu. Each event occurs once. |
| Dialogue, lip movement, caption and prompt | Choose a common stopping point or repeat a meaningful phrase. | Keep the short “not” in the warning. Avoid starting audio and subtitles twice. |
| Music, effects and reflections | Decide what fades, what plays separately and what keeps its playback position. | Listen to the transition. A lingering sound must not signal a new event in the world. |
| Input, cursor and vibration | Transfer control to the menu. Stop vibration. Clear any queued strike. | Wait for release of the button that closed Pause. Restore the cursor and control without a camera jump. |
| Interface, menu narration and save status | Keep these working while simulation is stopped. Announce the write result. | Closing Settings returns to the Settings row in Pause. The player decides when to resume. |

Assign an owner and an observable sign to each row. For cinematics, define pause, skip and replay separately. Each has its own command. If precise audio or time recovery is impossible, choose an acceptable replay point and test it on both dialogue and danger.

## Nested screens and device loss

- Give players one accessible command to pause. Put Resume first as a safe action. Make Settings and help available immediately. Keep the route to the main menu separate from Resume.
- Back closes one layer. Time stays stopped throughout edits → discard confirmation → Settings → Pause. Holding one key must not close every layer. Returning must not strike the bell.
- In the single-player trial, request a stop on focus loss, device disconnection or backgrounding. Verify that time actually stopped. After reconnection, show how to take control with a suitable device. Focus alone must not restart the world.
- Track independent reasons for stopping. Closing a system dialog leaves a manual pause intact. A failed connection leaves the device disconnected. Duplicate notification of one event creates no extra layer. After a long sleep, recheck the save and session.
- After an interruption, offer a clear landmark, a stable view or a brief reminder of a known objective. Test player-initiated resumption and an optional countdown separately. Allow immediate control unless the game has a reason to delay it. [Research on interrupted tasks](https://escholarship.org/uc/item/18b4r661) suggests a hypothesis about cues. It gives no required return speed.

## Pause and progress

Ask separately, “If I quit now, where will I start tomorrow?” Pausing alone saves nothing. Name the last confirmed point, storage mode and whether the current scene can be saved. If the player can return only to the start of a fight, say so. A checkpoint game should make no promise of a manual save in mid-strike.

When leaving, show what the player would lose since the last confirmed point. Give them a way to stay. If Save and exit is available, wait for the result of that specific attempt. On failure, preserve the current world and previous save and offer a retry. Test late responses from a different attempt or profile. Verify the result by loading after a fresh launch.

The [sandbox](demo/index.html) can save location, outcome, lantern state and time on the clock. Elapsed time alone creates no new progress. Nested settings, display testing, [managing saves](saves.md) and [replaying the lesson](intro.md) all leave the hall paused. The display trial has its own clock. Compare it with the stopped clock in the hall. For acceptance in the full game, repeat the [test before, during and after contact](lab.md).
