# Saves and what survives the next launch

[Start](README.md) · [Virtual completion](virtual.md) · [Pause](pause.md) · [Trials](lab.md)

> “You stepped away from the bell and quit. Where do you expect to be tomorrow?”

Ask the creator first about the cost of a decision. Freedom to save before a choice, a checkpoint before a challenge and a permanent outcome create three different games. Tower of Silence uses manual saves and a separate checkpoint on approaching the bell for demonstration. If your game has a different intent, change this rule before designing the buttons.

## Who owns each state

| Source | In this example | What happens when an older chapter loads |
|---|---|---|
| World in the current session | Location, choice, lantern, time and practice-copy flag | Restore the selected snapshot. How the player entered determines whether this is practice. |
| Player history | Profile, slot, current snapshot, previous version and selected Continue destination | Preserve the other slots and the other player’s history. |
| Personal preferences | Buttons, assistance, camera, reading and sound | Keep the new layout and text size even when loading an older chapter. |
| Device | Display, graphics and temporary display restrictions | Choose a supported mode again if the display has changed. |
| Trial conditions | Error, delay, disconnection, disabled backdrop and simulated display | Clear forced events on reload. |

Keep **time on the game clock**, **time of saving** and **order of selection** distinct. A newer save can belong to an earlier chapter, and a player may return to it deliberately. In the sandbox the active destination changes after explicitly loading a regular save or successfully saving. Viewing a card, restoring a neighboring slot or opening a practice copy leaves the selection alone.

## What to show before confirmation

Show the owner, save name or number, place, state of a significant object, familiar task and time of saving. Label manual saves, autosaves and backups. If the card needs a date, source, screenshot and chapter, take them from that same point. Use a neutral image if there is a spoiler risk. Make the difference readable in text. See [XAG 109](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-109-objective-clarity) for examples of save card content.

Show both versions side by side before replacing one. For example, “This slot currently has you by the window with the lantern lit. You’re about to save the hall after the strike. Your previous save will become the backup. The older backup will be lost.” Give Back the first position. For the full game, agree on how many generations of backups can actually be restored.

## Responding to different storage states

| What the game knows | What to do now | What to preserve on failure |
|---|---|---|
| Check in progress | Allow Settings and exit. A timeout alone cannot tell you a profile is empty. | Last confirmed history. |
| A successful check found zero saves | Offer to start. Keep a path to backups of deleted saves. | Recoverable copies. |
| Several points found | Offer the selected one. Show the full list nearby. | Other playthroughs and their order. |
| Read interrupted | Say that the list is unknown. Offer a retry. | Original data. A late response must not supersede the current attempt. |
| Insufficient space or rejected write | Keep the scene open. Allow a retry or a different slot. | Earlier version and unsaved choice. |
| Damaged data | Offer to open a known readable copy separately. | Damaged original for later recovery. |
| Incompatible game version | Name the required release and a way back. Migrate a copy during an update. | Original until a trial load succeeds. |
| Offline | Identify the available local version and say the remote state is unknown. | Both progress histories until reconciled. |
| Local and remote copies differ | Let players compare them, postpone the choice or open one separately. | Both versions until players knowingly choose a replacement. |

[Steam Cloud support](https://help.steampowered.com/en/faqs/view/68D2-35AB-09A9-7678) describes conflicting copies and the risk of losing progress after a synchronization failure. Opening a separate practice story is our way of trying out the decision. For a real release, find out which parts of the dialog the platform already handles. Two independent replacement decisions can contradict each other.

## Saving in the finished game

1. Capture a consistent state at a moment the rules allow. Associate it with the profile, slot, data version and attempt number. The snapshot and caption must refer to the same event.
2. Show progress. Prevent duplicate submissions after accepting a command. If the profile changes, block old replies from updating the new screen.
3. Write the candidate separately from the last usable version. Verify that it is readable and compatible. Use the target platform’s reliable replacement mechanism. Preserve a path to recovery.
4. Update Continue only after confirmation. Report local success and network status separately. If Save and exit fails, stay in the world.
5. Relaunch to verify. Compare location, available choices, inventory, world events and number of rewards issued. Check that the introduction and important lines have no unintended repeats.

## Sandbox rules

- Each profile has three manual slots and one autosave slot. Each slot keeps one previous version. Restoring swaps the current and backup versions. A deleted manual save takes the place of the previous backup. Players cannot delete the autosave or overwrite it manually.
- If the selected save is deleted, Continue moves to the latest available point in write order. When no points remain, Start game is available. The Saves screen lets players restore a backup.
- The passage of time alone does not call for a save if the place, outcome and lantern are unchanged. Change this rule for a timed task. Replaying practice leaves the hall intact.
- **Two versions**, **Damaged save**, **Different version** and **Offline** use separate data. Opening a practice copy leaves history unchanged and turns autosave off in that copy. An explicit manual save from Pause does write the chosen point to the profile. In **Slow save check**, the person running the trial supplies the response.
- The [records module](demo/records.js) stores the example in a single browser entry. It leaves unknown formats or unreadable data in place and starts a temporary session. If another tab has already changed the contents, it rejects the write. This catches one particular conflict. It cannot guarantee simultaneous writes from two processes.

**What to show the creator.** Two cards side by side with a clear difference and an honest answer to “Where will I be tomorrow?” After the choice, show exactly that place.
