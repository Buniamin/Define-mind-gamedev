# Direct the opening shot and keep the game’s character

[Start](README.md) · [Research](research.md) · [Main menu](main.md)

**Art brief.** “It’s quiet here. One action could break the silence. I want to look at the bell first, and I can start playing right away.” Ask the creator if that is the right order of attention. A racing game or a party game among friends would call for a different brief.

## Choose a format by the cost of repeating an action

| Format | What it offers | What can go wrong | Trial |
|---|---|---|---|
| Typography over a still frame | The title, choices and silhouette of the world are visible. | The illustration takes all the attention. | Turn off the backdrop. Find the first action and turn the backdrop on again. |
| Live scene behind the controls | Time of day, weather or a familiar place brings the journey back to mind. | A flash hides words, loading delays input or the new backdrop reveals an event. | Accept input on a quiet frame while the scene loads. Compare with and without motion. |
| An object from the world, such as a journal | Material and gesture suggest the character’s trade. | Players have to hunt for Settings on the spine or wait for pages to turn. | Open the right section with the keyboard and say how to get back. Provide a direct action list. |

Respect the rules of the world. Scratched brass might reappear on the selection marker. Reserve the sound of the bell for the story event. Reveal a secret journal entry only after the current profile has discovered it. Decide which labels exist in the world and which speak directly to the player. Explain a system failure plainly.

## Storyboard an interactive shot

Start with four thumbnails. The method draws on [layout](https://www.disneyanimation.com/process/layout/) and [lighting practice at Disney Animation](https://www.disneyanimation.com/process/lighting/). The player decides when the shot changes.

1. **First interactive frame.** What can players recognize in silhouette? Can they see where to start and change settings? Allow input while decorative effects finish.
2. **Waiting.** Test the brightest, darkest and busiest parts of the loop. Keep each repetition from pulling the eye away from the selected row. Retain a still version.
3. **Changing the selection.** Brightness, the marker and position respond to a single input. During fast navigation, the marker goes straight to the current item. Interrupt obsolete transitions.
4. **Confirming.** Show that the game accepted the action. If loading takes time, give a clear status. Offer cancellation only when it works. Keep focus visible so the player knows a second press is unnecessary.

Annotate each thumbnail with the intent, focal point, first input and what the player will see with effects off. Test immediate entry and a long idle period separately. Measure time to readiness in the build, including a lower-powered device and a repeat launch.

## Reading the composition in our example

![Dark masonry on the left and a bronze bell in a luminous opening on the right](demo/belfry.png)

In the [original illustration](demo/belfry.png), a dark wall leaves room for the controls. Light in the opening outlines the bell. The small lantern echoes the warm rim of the metal. These are observations about the image. A trial will tell you where people look first.

- Capture the finished frame with the interface at the target aspect ratio. Outline the title, group of commands, active row and main object. Reduce the image to a few values. Squint and see which shape disappears.
- Compare the cool background, warm accent, saturation and area each occupies. Make a grayscale version. Can you tell a selection, an unavailable action and an error apart? A highlight away from the text can attract attention even when the type has plenty of contrast.
- Measure contrast against the background directly underneath the letters after all layers have been composited. [XAG 102](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-102-contrast) gives reference ratios of 4.5 to 1 for regular text and 3 to 1 for large text as defined in that guide. Use the worst local background, including transitions and highlights. This check applies to the screen. It cannot measure illuminance in the hall or the player’s interest.
- Distinguish the expressive title face from the type used for controls. Check accented letters, the Cyrillic short I and Yo, long names, numbers, scales and icons at actual size. Reflow on narrow screens. Keep related groups together on wide ones. Leave the text editable.
- Remove the decoration and repeat the task. If players only now notice Continue, change the lighting or rhythm. If both versions are clear, let the creator choose the artistic direction.

### How to check the colors again

A [short calculation](contrast.cjs) covers nine text and background pairs. It reads colors from the [sandbox stylesheet](demo/style.css) and applies the [W3C formula for sRGB](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html). For instance, sound captions have light letters and a dark translucent backing of their own. Place solid white underneath. This is the brightest possible background in this model. In version 0.2 the result is about 9.85 to 1. With these layers in place, you can try different illustrations.

For commands over a gradient, the same substitution cannot describe the entire frame. Check the color behind each row at the actual resolution, particularly when the backdrop is cropped differently. The calculated margin behind dialogue applies only to that area. See [results and limits](evidence.md).

## Sound direction

First decide which events need a voice, a sound effect or silence. In an [interview with the team behind The Outer Worlds](https://www.asoundeffect.com/the-outer-worlds-sound/), Ali Mohsini describes breaking down the interface in advance and testing cues in context. In your trial, use separate tracks for ambience, confirmations, alerts, speech and menu narration.

| Event | Suggested sound | What to check in the full mix |
|---|---|---|
| First frame | The quiet breathing of the sea | Volume is already adjustable. The first word comes through. |
| Moving between items | A short, dry rustle | Fast navigation avoids a continuous crackle. Spoken item names remain clear. |
| Confirm and cancel | Two distinct gestures with a shared texture | The screen also makes each action clear in silence. The success cue follows the result. |
| Pausing mid-word | Stop the line together with its caption or repeat the phrase at an agreed point | Preserve the word that signals a prohibition. Avoid overlapping voices, abrupt volume changes and a false bell strike. |

Compare versions at similar perceived loudness. Listen to transitions on headphones and a small speaker, then take the route with sound off. Work with human performers for dialogue. System narration helps players navigate. The bundled sandbox is silent. Test music and effects in a separate session.
