# Introduction, first minutes and replay

[Start](README.md) · [First screen](main.md) · [Settings](settings.md) · [Sandbox](lab.md)

**Help players understand where they are, why they might act and how to take the first step.** That is enough to let them start playing. Introduce each later skill when it becomes useful.

> “The lighthouse ahead of you goes dark. Would you like to try sending a signal yourself, or shall we go straight to the tower?”

Ask the creator what must remain a mystery, how much the first mistake should cost and what the character cannot yet know under the rules of this world. In Tower of Silence, players can learn early that the lighthouse has gone dark. They should hear the Keeper’s warning for the first time at the bell. Give the Settings screen a neutral sample line.

## Separate three tasks

| Task | What the player can do | How to skip it | How to return |
|---|---|---|---|
| Prepare the game | Adjust language, size, sound, input and camera motion before the first scene. | Accept suitable defaults right away. | Open the same settings from the menu or Pause. |
| Enter the story | See the place, the event and the character’s motivation. | Skip the sequence and keep the essential objective. | Read known information in the journal or replay the opening. |
| Learn an action | Use one landmark and the current button to produce one clear result. | Go straight to the hall. | Repeat the exercise from Pause and return to the same moment. |

Keep skipping a cinematic independent of skipping a lesson. Experienced players value the freedom to start immediately. New players need a way back to a step they missed. This example uses a short text introduction. **Show introduction** controls the offer at the start of a new game. Replay remains available from Pause.

## Build one teaching moment

1. **Show the reason.** The light on the distant island goes out. If the mystery depends on concealing the objective, show only the visible change.
2. **Offer a safe action.** Use a practice lantern. Lighting it changes only the exercise. The clock in the hall and the story stay where they were.
3. **Read the hint from the active layout.** The game requests the `act` action. The layout supplies E, F or the assigned gamepad button. Keep the letter out of the artwork and recorded dialogue. An actor can say “Light the lantern.” Insert the button symbol separately.
4. **Make the result clear.** A light appears on shore. The heading changes to “The beacon is lit”. Players can understand the result with the sound off. In a voiced version, synchronize contact, light and the signal, and describe them in text.
5. **Hand over control.** Wait for the player to release the button. A separate action takes them into the hall. There, the same interaction lets them approach the bell. Ringing it requires an explicit choice on a different row.
6. **Check whether the lesson carries over.** Give the task “Approach the Keeper and leave the bell alone.” Avoid naming the button. What players do, whether they open the journal and when they ask for help tell you more than “I understand.”

This exercise draws on [guidance on interactive tutorials](https://gameaccessibilityguidelines.com/include-interactive-tutorials/) and [XAG 109 on replaying tutorials, objectives and story](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-109-objective-clarity). The creator decides the scene, the sequence of hints and the cost of an error.

## What to use while the scene is unfinished

- **No cinematic yet.** Set out three rough frames side by side. The lighthouse goes dark, the player manages to pause, then the player controls the character again. For each frame, specify what is known, where dialogue resumes, what a skip does and what goes into the journal.
- **No animation yet.** Distinguish readiness to accept a command from the event having occurred. Let a single press advance only one step. Simulate focus loss just before the action and immediately afterward.
- **No complete save system yet.** Supply sample states at the start, halfway through the exercise and on entering the hall. If interrupted before completion, offer to replay or skip the lesson. In the full game, track receipt of a story reward separately from viewing the scene.
- **The creator is unsure about hints.** Try one scene with the objective alone, then with the objective and button. Remove both from view and keep the journal available. A trial in which players found the route on their own gives you a basis for discussing how much help to offer.

## Leaving the exercise

| Entered from | What happened | Return to |
|---|---|---|
| New game | Skipped or completed the exercise | First safe action in the hall. |
| New game | Canceled before entering the world | Main menu with the previous autosave intact. |
| Pause | Replayed, canceled or skipped | “Intro and tutorial” in the same pause session. |
| Introduction | Applied or canceled settings | The Settings button that opened the screen. Practice uses the resulting layout. |
| A story sequence in the full game | Interrupted or skipped | An agreed line or scene boundary, with no change in the number of events and rewards. |

**Ready for the next trial?** A new player can take a safe first step unaided. A returning player can continue immediately. Someone who skipped the exercise can find it again without losing progress. Record these observations separately from automated transition tests.
