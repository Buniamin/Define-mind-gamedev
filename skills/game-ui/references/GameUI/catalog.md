# Tower of Silence settings by category

[Start](README.md) · [Designing settings](settings.md) · [Lab exercises](lab.md) · [Open the demo](demo/index.html)

The seven categories show 49 rows for a single active layout. Separate keyboard and gamepad bindings cover 8 actions. The catalog contains 57 fields.

Names, ranges, hints and presets come from the [demo catalog](demo/catalog.js). To regenerate this file, run `node build.cjs --write` from a working copy of GameUI. These are example values. Choose settings for your own game based on its devices and rules.

## Display

Shared by both profiles.

| Setting and field | Default | Options | Player hint |
|---|---|---|---|
| Display mode `mode` | Borderless | Windowed / Borderless / Fullscreen | Windowed mode keeps a frame. Fullscreen uses a separate display mode. Only the preview changes here. |
| Resolution `resolution` | 1920 × 1080 | 1280 × 720 / 1920 × 1080 / 2560 × 1440 / 3840 × 2160 | The number of pixels in the image. Confirm changes before keeping them. Labels and buttons stay the same size. |
| Refresh rate `hz` | 60 Hz | 60 Hz / 120 Hz / 144 Hz | How often the screen refreshes. Available rates depend on the sample device. |
| VSync `vsync` | On | Off / On | Sync frames to the display refresh. Compare screen tearing and responsiveness. |
| Frame rate limit `limit` | 60 | 30 / 60 / 90 / 120 / Unlimited | The highest frame rate allowed. Actual performance may be lower. |
| HDR `hdr` | Off | Off / On | High dynamic range needs a compatible display. Test it separately from normal brightness. |
| Brightness `brightness` | 100% | 60% … 140%, step 5% | Keep a faint detail visible in shadow. Can you tell the two brightest patches apart? |

## Graphics

Shared by both profiles.

| Setting and field | Default | Options | Player hint |
|---|---|---|---|
| Textures `textures` | Medium | Low / Medium / High | Surface detail up close. Compare stone and metal. Detailed textures use more video memory. |
| Shadows `shadows` | Medium | Off / Low / Medium / High | Sharpness and reach of shadows. Look at the edge of the opening and the foot of the lantern. |
| Reflections `reflections` | Medium | Off / Low / Medium / High | Light on wet stone and water. Check whether it draws your eye away from the path. |
| Volumetric fog `fog` | Light | Off / Light / Dense | Depth and visibility of the distant shore. Compare the silhouette of the lighthouse. |
| Anti-aliasing `aa` | TAA | Off / FXAA / TAA | Smooths jagged edges. Check sharpness and trailing during movement separately. |
| Dynamic resolution `dynamic` | Off | Off / On | The game adjusts its internal resolution. Turn this off to return to your saved render scale. |
| Render scale `renderScale` | 90% | 50% … 100%, step 5% | The resolution of the world inside the frame. Lower values soften detail. Menu text stays sharp. |

- **Performance** changes the following settings — textures — Low, shadows — Off, reflections — Off, volumetric fog — Off, anti-aliasing — FXAA, dynamic resolution — Off, render scale — 65%.
- **Balanced** changes the following settings — textures — Medium, shadows — Medium, reflections — Medium, volumetric fog — Light, anti-aliasing — TAA, dynamic resolution — Off, render scale — 90%.
- **Detail** changes the following settings — textures — High, shadows — High, reflections — High, volumetric fog — Dense, anti-aliasing — TAA, dynamic resolution — Off, render scale — 100%.

## Camera

Saved for the active profile.

| Setting and field | Default | Options | Player hint |
|---|---|---|---|
| Field of view `fov` | 90° | 60° … 110°, step 5° | A wider angle shows more to either side. Notice how large the landmark appears. |
| Sensitivity `sense` | 100% | 25% … 200%, step 5% | Use the arrows under the preview. Compare how far the marker moves in one step. |
| Invert vertical look `invert` | Off | Off / On | Reverse up and down. Try it on the marker. |
| Camera shake `shake` | 30% | 0% … 100%, step 10% | Strength of the jolt on impact. The preview deliberately stays still. |
| Motion blur `blur` | Off | Off / On | Smooths camera motion. Turn this off for sharper edges as you turn. |
| Stick dead zone `deadzone` | 10% | 0% … 40%, step 5% | Ignores small movements around the center. A large dead zone makes fine control harder. |

- **Steady camera** changes the following settings — camera shake — 0%, motion blur — Off.

## Controls

Saved for the active profile.

| Setting and field | Default | Options | Player hint |
|---|---|---|---|
| Button prompts `input` | Keyboard | Keyboard / Gamepad | Choose a layout for prompts, practice and the scene. The two layouts are saved separately. |
| Interact · key `key_act` | E | A–Z, 0–9 | Choose a button. If it is taken, you can swap actions. Esc always cancels. |
| Interact · gamepad `pad_act` | X | A / B / X / Y / LB / RB / LT / RT / Menu / View / D-pad ↑ / D-pad ← / D-pad ↓ / D-pad → | Choose a button. If it is taken, you can swap actions. Esc always cancels. |
| Lantern · key `key_light` | F | A–Z, 0–9 | Choose a button. If it is taken, you can swap actions. Esc always cancels. |
| Lantern · gamepad `pad_light` | Y | A / B / X / Y / LB / RB / LT / RT / Menu / View / D-pad ↑ / D-pad ← / D-pad ↓ / D-pad → | Choose a button. If it is taken, you can swap actions. Esc always cancels. |
| Journal · key `key_journal` | J | A–Z, 0–9 | Choose a button. If it is taken, you can swap actions. Esc always cancels. |
| Journal · gamepad `pad_journal` | LB | A / B / X / Y / LB / RB / LT / RT / Menu / View / D-pad ↑ / D-pad ← / D-pad ↓ / D-pad → | Choose a button. If it is taken, you can swap actions. Esc always cancels. |
| Pause · key `key_break` | P | A–Z, 0–9 | Choose a button. If it is taken, you can swap actions. Esc always cancels. |
| Pause · gamepad `pad_break` | Menu | A / B / X / Y / LB / RB / LT / RT / Menu / View / D-pad ↑ / D-pad ← / D-pad ↓ / D-pad → | Choose a button. If it is taken, you can swap actions. Esc always cancels. |
| Forward · key `key_forward` | W | A–Z, 0–9 | Take a step in Test layout. In the hall you move by choosing story actions. |
| Forward · gamepad `pad_forward` | D-pad ↑ | A / B / X / Y / LB / RB / LT / RT / Menu / View / D-pad ↑ / D-pad ← / D-pad ↓ / D-pad → | Take a step in Test layout. In the hall you move by choosing story actions. |
| Left · key `key_left` | A | A–Z, 0–9 | Take a step in Test layout. In the hall you move by choosing story actions. |
| Left · gamepad `pad_left` | D-pad ← | A / B / X / Y / LB / RB / LT / RT / Menu / View / D-pad ↑ / D-pad ← / D-pad ↓ / D-pad → | Take a step in Test layout. In the hall you move by choosing story actions. |
| Backward · key `key_backward` | S | A–Z, 0–9 | Take a step in Test layout. In the hall you move by choosing story actions. |
| Backward · gamepad `pad_backward` | D-pad ↓ | A / B / X / Y / LB / RB / LT / RT / Menu / View / D-pad ↑ / D-pad ← / D-pad ↓ / D-pad → | Take a step in Test layout. In the hall you move by choosing story actions. |
| Right · key `key_right` | D | A–Z, 0–9 | Take a step in Test layout. In the hall you move by choosing story actions. |
| Right · gamepad `pad_right` | D-pad → | A / B / X / Y / LB / RB / LT / RT / Menu / View / D-pad ↑ / D-pad ← / D-pad ↓ / D-pad → | Take a step in Test layout. In the hall you move by choosing story actions. |
| Vibration `rumble` | 60% | 0% … 100%, step 10% | Gamepad feedback strength. Set to zero to turn vibration off. |

## Audio

Saved for the active profile.

| Setting and field | Default | Options | Player hint |
|---|---|---|---|
| Master volume `master` | 80% | 0% … 100%, step 5% | Adjust all groups together. This preview shows relative levels only. |
| Dialogue `voice` | 100% | 0% … 100%, step 5% | The Keeper’s voice. Check its balance against the sea. |
| Music `music` | 60% | 0% … 100%, step 5% | Music under dialogue and in the main menu. |
| Ambience and effects `effects` | 75% | 0% … 100%, step 5% | Footsteps, wind, bell and reflections in the hall. |
| Interface `interface` | 50% | 0% … 100%, step 5% | Sounds for navigation, confirmation and errors. |
| Dynamic range `dynamics` | Standard | Night / Standard / Wide | Night mode brings loud and quiet sounds closer together. Your mixer settings stay the same. |
| Output `output` | Stereo | Headphones / Stereo / Mono | Listening format. In mono, check whether captions convey the direction of sounds. |

- **Dialogue first** changes the following settings — dialogue — 100%, music — 30%, ambience and effects — 40%, dynamic range — Night.

## Text

Saved for the active profile.

| Setting and field | Default | Options | Player hint |
|---|---|---|---|
| Interface size `scale` | 100% | 100% / 125% / 150% | Size of controls and explanations. Subtitle size has its own setting. |
| High contrast `contrast` | Off | Off / On | Stronger backgrounds and selection outlines. World brightness stays the same. |
| Subtitle size `captionSize` | 100% | 100% / 125% / 150% | How large dialogue appears on screen. |
| Subtitle language `captionLang` | English | English / Russian | Changes dialogue and sound captions in the hall. The demo menus stay in English. |
| Speaker name `speaker` | On | Off / On | Show who is talking to you. |
| Sound captions `cues` | On | Off / On | Describe important sounds in square brackets. |
| Subtitle background `backing` | Dark | Dark / Solid | Keeps words readable on bright scenes. High contrast always uses a solid background. |

- **Large and clear** changes the following settings — interface size — 125%, high contrast — On.

## Game

Saved for the active profile.

| Setting and field | Default | Options | Player hint |
|---|---|---|---|
| Hall hints `help` | Objective | No hints / Objective / Objective and button | Show the current objective with an optional action button. The journal is always available. |
| Objective under Continue `goals` | On | Off / On | Only show an objective already known in this save. |
| Confirm bell strike `guard` | On | Off / On | Ask once more before ringing the bell. Other choices stay quick. |
| Autosave `auto` | On | Off / On | Update a separate checkpoint as you approach the bell. Manual saves stay intact. |
| Show introduction `lessons` | On | Off / On | Offer a short lesson when starting a new game. Replay it later from Pause. |

- **Explore on your own** changes the following settings — hall hints — No hints, objective under continue — Off, confirm bell strike — Off.

## Linked settings

- These settings need separate confirmation — display mode, resolution, refresh rate, hdr. Reverting them keeps other edits in the draft.
- At 3840 × 2160 the large display supports only 60 Hz. The handheld trial temporarily uses fullscreen at 1280 × 720, 60 Hz and SDR.
- Dynamic resolution locks render scale. High contrast makes the subtitle background solid. Turning the constraint off restores the previous choice.
- Bindings are unique within each layout. Swapping requires confirmation. Resetting Controls affects both layouts.
- The illustrative meter shows master volume times group level divided by 100, rounded to a whole percentage.
