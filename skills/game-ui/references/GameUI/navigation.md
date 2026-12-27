# Finding an action and getting back

[Start](README.md) · [Settings](settings.md) · [Pause](pause.md)

Focus answers the question “What will happen if I press Confirm now?” An enabled value, the pointer, the selected tab and keyboard focus can all be in different places. Draw the four states side by side. Show the frame to someone without prompting them.

## Map the route before styling it

Draw the transitions for one task. Include the opening action, first available item, way to cancel, moment of application and return point. A command that is invalid on the new screen does nothing. [XAG 112](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-112-ui-navigation) covers navigation order and [XAG 113](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-113-ui-focus-handling) covers focus visibility.

| Where you are | Immediately available | What Back does |
|---|---|---|
| Main menu | Start or a verified save, plus Settings | Preserves progress and keeps any route out of the game explicit. |
| Settings opened from Pause | Last meaningful group or first item | Returns to Settings in the pause list if there are no changes. |
| Unsaved edits | Changes and Apply are visible | Opens a choice about what to do with edits. |
| Discard confirmation | A safe way back to editing | Closes just the confirmation. |
| Pause | Resume, world status and save status | Returns to the scene on a separate input in accordance with the agreed rule. |

When remembering a list position, restore the row by stable ID and restore the scroll position too. If an entry disappeared, select an understandable, safe neighbor and explain the change. Keep focus inside an open confirmation. A message, list refresh or language change must never move it onto a dangerous button.

## One input, one result

- **Keyboard.** Travel the entire route without a mouse. Visit the buttons in sequence and then try the arrow keys. Explain where arrows change the row and where they adjust a value. Text entry, canceling a binding and editing numbers must leave the world alone.
- **Gamepad.** Begin with one controller. Draw the next item for each direction. Decide whether the list should wrap from the end to the beginning. In a grid, check edges, incomplete rows and movement off screen. Distinguish initial movement from a held direction. Ignore minor stick drift so it cannot steal the selection. Disconnect and reconnect the device.
- **Mouse and touch.** Include the label in the click target. Make help available without hover. Starting a scroll must not confirm a selection. Test lifting a finger outside a button, a second finger, screen edges and system insets. When the mouse stays still, a new row appearing under it should not take focus by itself.
- **Changing devices.** Update hints in place after deliberate input. Ignore stick noise that would otherwise make letters and symbols flicker back and forth. Check hardware layouts and system conventions. For instance, [Steam Deck review requirements](https://partner.steamgames.com/doc/steamhardware/compat?l=english) tie prompts to the input in use. This is one platform’s example.
- **Screen boundaries.** The current input owner consumes the press. Keep the rest of that press from carrying over to the next screen. Wait for release after confirmation. Allow repeats for list movement. After returning from the background, test a held stick, a missing release event and a second press.

## Remapping without trapping the player

Separate gameplay actions from menu navigation. Show every place where a binding change applies. If two actions conflict, name both and offer a swap, a second button or cancellation. Preserve usable ways to confirm, go back and restore controls. Update prompts in the world, tutorial and menu together. Provide an accessible way to perform the same action without requiring rapid presses, holds or button combinations. Test it from launch through exit. See [XAG 107](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-107-input).

## Text, language and hearing

1. Keep strings separate from graphics. Give translators the context, action, variables and intended meaning. Check long strings, wrapping, plurals, actual fonts and vertical space. For right-to-left languages, check mixed numbers, names and icons in context. Simulated expansion helps find overflows. A native speaker checks meaning. See [W3C on text length in translation](https://www.w3.org/International/articles/article-text-size/) and [Netflix Games localization practice](https://partnerhelp.netflixstudios.com/hc/en-us/articles/4411631891859-Netflix-Games-Internationalization-Requirements).
2. Read from a typical viewing position for a TV, monitor and handheld display. Enlarge text to the project maximum. The player should still see what a row does, its value and how to leave. Compare visible glyph and icon size with [XAG 101](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-101-text-display) and motion with [XAG 117](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-117-visual-distractions-motion). Preserve readable type size when fitting a long translation.
3. Give each element a meaningful name, role, state, value with units and available action. Announce the heading, current selection and result of an error. Interrupt outdated messages during fast navigation. Keep a ticking seconds counter from drowning out narration. [Forza Motorsport](https://support.forza.net/hc/en-us/articles/46524064744851-Forza-Motorsport-Accessibility-Support) illustrates an actual system and its language limits. See [XAG 106](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-106-screen-narration) and [XAG 114](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-114-ui-context).
4. Remove sound, then color and decorative motion. Can players still understand an error? For a separate screen reader trial, involve a person who uses the technology and use the target device. Navigating with eyes closed cannot establish accessibility. Check names, pronunciation and interruptions in every supported language.
5. Before release, publish a short description outside the game covering available features, where to enable them and known limitations. Compare it with the actual build using [XAG 121](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-121-accessible-feature-documentation). Record tested devices and coverage gaps on the acceptance sheet.
