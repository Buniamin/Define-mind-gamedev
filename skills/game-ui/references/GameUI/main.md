# Main menu for new and returning players

[Start](README.md) · [Direction](direction.md) · [Introduction](intro.md) · [Saves](saves.md) · [Tests](lab.md)

Ask someone to finish this sentence. “If I press the first button now, I’ll find myself…” Let them answer unaided. Compare their expectation with the location, moment and character they see after loading. Try this on a first visit and again when they return.

## Before the first line of dialogue

1. Make the first screen accessible as soon as the game can accept input. Apply known preferences before the opening sequences. Show how to change language, volume, menu narration, captions and text size. Respect system preferences where the platform provides them. Check that players can reach help without reading a small hint.
2. Offer a brief first-time setup. Let players postpone optional steps. Display each language in its own language. Use a consistent location and symbol so players can correct a mistaken selection. Make essential settings available before any required training.
3. Show subtitles from the first meaningful line of speech or let players enable them beforehand. Check that they can replay the first scene with spoken dialogue. Start your research with [XAG 104](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-104-subtitles-captions) and [XAG 106](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-106-screen-narration).
4. Decide what a “Press any button” screen does. In local play it can identify a profile and input device. If the game already knows both, compare this with going straight to the menu. The press that identifies the player must not also start the game. Check which screens the target platform requires.
5. Keep Settings available while artwork loads or the game checks a save. Let players skip repeated presentation sequences where allowed. Avoid playing a loud loop while they look for the volume control.

## What to offer first

| What you know for certain | Primary action and explanation | Safeguard |
|---|---|---|
| Fresh profile with no saves | “Start game” | Hide Continue until it has a real destination. |
| Save check in progress | “Checking saves” with access to Settings | Do not declare the profile empty. Keep the action under a pressed button stable. |
| One valid checkpoint | “Continue” with location and time | Optionally remind players of a known objective. Explain whether they resume at a checkpoint or at the exact moment they left. |
| Several playthroughs | “Continue” with the selected save, next to “Choose playthrough” | Show the profile, chapter, date and source. Warn before replacing anything. |
| Damaged or incompatible save | “Couldn’t open this save” with the available recovery options | Preserve the original. Offer a way back, a backup or a separate playthrough. |
| Network unavailable or versions have diverged | “Two versions” or an accurate status for the current check | Distinguish local and online copies. Explain the consequences of a choice and whether it can wait. |
| Profile has changed | The new player’s screen | Clear the previous hint, backdrop and name. Discard late responses from the previous load. |

Continue opens the stated point for the selected profile. A file can exist even when the world cannot load. Validate the save again when opening it. On failure, preserve the data and offer a clear next step. “We couldn’t read your save. Try again” gives the player something to do. Keep the error code and other details available for diagnostics. See [XAG 115 on irreversible actions](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-115-error-messages).

## A quick storage test

In the [sandbox](demo/index.html), open Test panel → Slow save check. Ask the player what they can do while the game looks for saves. Suggest making the text larger. Show an error, retry the check and finish it. With a new profile you can now say with confidence that no saves exist. With a returning profile the player can choose a save. In both cases the player can reach Settings and leave the screen.

## Returning with a purpose

Suppose the creator values independent exploration. Offer two captions under the same button.

> A · Hall by the Sea · At the entrance<br>
> B · Hall by the Sea · At the entrance<br>
> Approach the bell.

B comes at a cost. One player recognizes their earlier intention. Another feels they have been assigned a task. Use only information the player already knows at that point. If the objective is secret, leave the location visible or let the player request the last journal entry. As the story progresses, the background may change only within that playthrough. Test what happens when the player cancels a switch to another slot. An [objective reminder](https://gameaccessibilityguidelines.com/indicate-allow-reminder-of-current-objectives-during-gameplay/) can also help during play.

## What to move away from the main choices

Put common, safe actions in a familiar order. Give news, the store, credits, help and add-ons space according to the project’s actual needs. An important announcement must not steal focus in the middle of a press. Show Quit only when it can do what it promises in this environment. Distinguish “Main menu”, “Leave session” and “Quit game”. When starting over with an existing save, offer a free slot or explain exactly what the player would replace. Give the safe choice initial focus.

## How to tell if the change helped

On one timeline, mark launch, the first recognizable frame, the first input the game accepts, confirmation of the choice and the first action the player controls in the world. Separate unavoidable delays, network waits and time spent admiring the view by choice. Compare a cold start, a repeat launch, an offline start and a return after a long break on the same device. Success means the player reached the intended destination, understood the state of their progress and saw no unintended events.
