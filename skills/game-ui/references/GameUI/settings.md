# Settings players can understand and undo

[Start](README.md) · [Full settings catalog](catalog.md) · [Controls](navigation.md) · [Pause](pause.md) · [Sandbox](lab.md)

Offer a single everyday task. “At night I turn the volume down, but I still want to hear every word.” Players should be able to find a solution, try it on the spot, understand the trade-off and restore the earlier sound. The person implementing the solution can look up the name of the audio technology.

## A sandbox for seven different questions

All [settings, limits and defaults](catalog.md) come from a single [catalog](demo/catalog.js). An artist or performer needs only the action, the example and what must stay the same. Keep the full list out of their brief.

| Where | What to ask the player | What the trial shows |
|---|---|---|
| Display | “Change the mode and imagine the picture disappears.” | Use Esc without seeing the screen, check refresh rate limits, extend the timer and restore the previous choice. |
| Graphics | “Make the shore mysterious and keep the lighthouse visible.” | Compare shadows, water, fog, detail and sharpness in one shot. Refine a preset one row at a time. |
| Camera | “Move the marker to the light. Reverse the direction you usually use for up.” | Observe the separate effects of sensitivity, inversion and field of view. |
| Controls | “Try the new buttons before you save.” | Test layout accepts movement and interaction from the draft. The hall uses applied values. |
| Audio | “At night, keep speech in front without muting the world.” | See how master volume affects four groups. Use the readings to discuss balance. |
| Text | “Show who is speaking and hide the caption for the water.” | Change the name, language, sound caption, backing and dialogue size on a neutral example. |
| Game | “Let me decide, but give me a way to recall my objective.” | In-scene help, the journal and the objective on the main menu are independent. Adjust autosave, the introduction and confirmation of a bell strike. |

In the controls exercise, steps on a grid stand in for the response of a character that does not exist yet. One press moves a marker by one cell. Reach the light and test the action. Return to the bindings and undo the swap. When the character exists, repeat with the character’s speed, camera and animation. Cell size and step count say nothing about the scale of the location.

## Organizing the categories

Make frequent changes easy to find and provide a direct route to accessibility settings. In a complex game, add search in the player’s own words, a list of changed items and a way back to the last setting. “I feel motion sick” may lead to several camera controls. One setting can be reachable from several places while retaining a single value. When an option is temporarily unavailable, explain why and how to regain access. When designing a future game, include the features it needs and specify the expected response. In the shipping build, show available features and explain temporary limits.

| Request | Offer first | Open for finer adjustments | How to check |
|---|---|---|---|
| “It’s hard to read.” | Text size, backing and contrast | Separate sizes for menus and dialogue, line spacing, speaker names and descriptions of important sounds | Two lines over bright and dark shots, a long caption and a choice read aloud. |
| “I can’t hear the words.” | Dialogue, effects, music and master level | Separate interface, voice chat and menu narration, night mode, output device and mono | One neutral human line against background noise, then a busy passage from the game. |
| “It’s hard to press the buttons.” | Remapping and a tap option for held actions | Alternate button, repeat, dead zone, inversion and sensitivity per axis, vibration | Perform, cancel and repeat an action with one chosen device. |
| “The camera tires me out.” | Reduce movement and shake | Head bob, motion blur, flashes, field of view and turn speed where relevant | Start with a calm view and a way to stop. Try movement only if the player wants to. |
| “The game stutters.” | Choose between smooth motion and detail | Frame rate, synchronization, render scale, shadow and reflection quality | Use the same demanding scene and route. Check frame times, hitches and visibility of the target. |
| “It’s too dark.” | A display adjustment with a sample | Display, output mode, resolution and SDR or HDR calibration where supported | Look for a faint shadow detail and a bright texture on the target display. Check the interface separately. |
| “I want to understand what’s happening.” | Text, voice and subtitle languages, objective reminder | Prompts, pace, difficulty and assistance with particular actions | Make the same choice without sound and without relying on color. Check which rules change. |

[XAG 105](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-105-audio-accessibility) describes independent audio controls. [XAG 104](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-104-subtitles-captions) shows captions in context. Check technical modes against the target platform’s documentation and the available display. An ordinary screenshot cannot establish lasting frame rate gains, zero delay or HDR calibration.

## Previews and presets

Let players experience the effect where they make the change. For shadows, show a fixed landmark and movement past it. For text, keep the same lighting and line length. For audio, let players explicitly start, stop and repeat the sample. Explain silence on the selected output. Respect mute and the initial volume. Avoid revealing dialogue, an enemy or a location from a later episode. Use different material for blind listening so the settings sample cannot give away the answer.

[Naughty Dog describes](https://blog.playstation.com/2020/06/09/the-last-of-us-part-ii-accessibility-features-detailed/) three presets that combine options from different categories and allow individual changes. Our approach is to name a preset for the task it serves and show the values it will replace **before applying**. In the sandbox, **Large and clear** sets interface size to 125% and turns high contrast on. Sound captions stay as they were. If the player already uses 150%, warning about the reduction is just as important. Let players refine the preset or cancel the whole change. Switching to manual adjustments must preserve the other values.

## What Apply means

1. Capture the current effective values, profile and device. Check separately what is already stored for the next launch.
2. Open a draft. Preview reversible changes immediately. Give a way back to the original state. Name the scope of any reset. Cancel restores the state on entry. Defaults proposes the product’s initial values.
3. When leaving with edits, offer to stay, save the choice or explicitly discard it. Back closes one level. Make Apply reachable without a mouse.
4. Check compatibility. If a setting requires a restart or a new session, say when it will take effect. After a partial failure, list what took effect and what reverted. Ask before substituting the nearest supported value.
5. Check the actual result against the request. Write usable values to the right profile or device. If persistence fails, say “Text will stay large until you quit. We couldn’t save this for the next launch.” Offer a retry. Check that the values load after a restart. “Selected”, “active now” and “restored after launch” each need their own evidence.

If each change saves immediately, say so and let players undo the last one. In online play, warn about effects on other players. On a shared computer, test two profiles. Validate monitor-specific settings before moving them to another display. After an update, preserve familiar values and explain replacements for retired options.

## When the picture disappears

Keep a known working display mode. Offer a temporary trial of the new one. Before switching, explain how to revert and let the player choose how much time to allow for confirmation. Provide a familiar key to cancel without seeing the screen. If there is no confirmation, restore the working mode, including on focus loss. Ensure the next launch is safe after an unexpected exit. Never require blind confirmation. Preserve accessibility preferences when resetting the display.

Remove time pressure from ordinary menus. If a protective timeout is necessary, check the warning, extension and accessibility separately against [XAG 116](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-116-time-limits). Exercise failure in a test environment with an independent recovery path. In the [sandbox](demo/index.html), the simulated mode gives the player 20 seconds to confirm. The player can add another 20 seconds. Esc, loss of focus or expiry restores the previous mode. All other edits remain available.
