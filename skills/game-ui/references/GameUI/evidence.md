# What we tested in GameUI 0.2

[Start](README.md) · [Demo](demo/index.html) · [Scenarios](lab.md) · [Catalog](catalog.md)

26 December 2026 · Tower of Silence is a teaching example for discussing the interface of a single-player 3D game. The story and setting values are suggestions for experiments. The creator’s preferences and results from player trials remain open.

## Reproducible checks

The sandbox itself needs only a browser. We used Node.js 26.3.0 for development. Run the following commands from the GameUI directory. They need no additional packages.

```sh
node --test checks.cjs
node contrast.cjs
node build.cjs --check
```

- The [test suite](checks.cjs) passed **50 of 50** checks on data, model decisions and markup. One test uses a fixed random seed to replay 120 sequences of 210 actions. It reaches all 21 screens. It checks for unique IDs, a valid focus target, valid data and preservation of progress during practice. It samples possible states.
- Two additional tests exercise the command-line builder in temporary CRLF copies of all source text files. The same bytes must be generated as in an LF checkout, and a changed catalog or standalone page must still fail validation.
- The [contrast check](contrast.cjs) evaluates nine pairs in the standard theme. Approximate ratios to 1 are 15.88 for dialogue, 9.98 for the speaker name, 9.85 for sound captions, 11.64 for Apply, 13.74 for the action key, 13.96 each for messages and warnings, 14.13 for the clock label and 9.76 for the clock digits. The script reads selected CSS properties. It places white behind dark translucent panels that carry light text. The [direction guide](direction.md) describes the method and its limits.
- The [builder](build.cjs) checks the generated catalog against the file on disk. If `dist/Tower-of-Silence.html` exists under GameUI, it checks that standalone page too. Run `node build.cjs --write` in a writable copy to update both generated files. Keep the `demo` folder and its illustration together. The archive contains the editable source version. The standalone page opens on its own.

## Browser observations

**Original edition, 26 December.** We opened both delivery formats through a temporary local server. That session did not test double-clicking the files on disk. The sandbox sends no data over the network. We used the keyboard and pointer. The table uses the English labels for those original observations.

| Task | What we saw in the browser |
|---|---|
| Select Detail and swap E and F | The list showed five device changes and two profile changes from the defaults. After applying them, F worked in practice and on entering the hall. |
| Try bindings before applying them | We moved Interact from F to W in the draft. Two presses of F, two of D and one of W lit the lantern. The on-screen gamepad gave the same result. |
| Switch profiles | The Keeper had a separate history. The Wanderer kept personal bindings. After movement was added, earlier bindings and history still loaded. |
| Replay the introduction from Pause | Pause showed “At the entrance · 05:01” both before and after practice. |
| Test a display mode and revert | The display returned from 2560 × 1440 at 120 Hz to 1920 × 1080 at 60 Hz. Six graphics changes from switching presets stayed in the draft. |
| Simulate a handheld display | The panel showed 1280 × 720 at 60 Hz with HDR off. The mode was temporarily locked. |
| Interrupt the save check, retry and open Settings | The Camera tab accepted a motion blur change. On return, the response identified “At the entrance · 05:01”. |
| Delete and restore a sample save | From both the main menu and Pause we recovered “Save 2 · At the window · 09:34”. With the first save selected, restoring the neighboring save preserved “At the entrance · 05:01” even after reloading. |
| Reject a write on exit and retry | The failed write preserved the previous save and the choice by the window. Turning the simulated fault off let the save finish. Reloading and choosing Continue returned us to the window with the lantern lit. |
| Open every category in a narrow window | At 320 × 640, 150% interface size and high contrast, the page fit the width of the window. It required vertical scrolling. We checked the shortcuts to the preview, Apply and the categories. |

During these checks we separated the motion blur control from the window focus event. We fixed deletion before the scene starts and a bug that moved the Continue destination when another save was restored. The key label on a light button now has a dark background of its own.

**English edition, 27 December 2026.** We repeated the automated checks and opened both `demo/index.html` and the generated standalone page directly from disk in offline Chromium 151. Each run reached all 21 screens. We tested the F/E swap, both practice layouts, the English → Russian → English subtitle switch, saving and reloading at the window, restoring a deleted save, retrying the save check and reverting a display mode. We also opened all seven categories at 320 × 640, 150% and high contrast. No horizontal page overflow, page errors or external requests appeared on these routes. The title held its two lines at 11 sample widths from 320 to 2560 pixels. The English build uses its own browser storage key. A test value stored under the original key stayed intact.

## Limits of the evidence

The browser runs the actions, screen transitions, draft settings, separate clocks, simple exercises and local storage. Simulated responses support [virtual completion](virtual.md). Cloud storage, display modes, HDR, performance, audio processing, vibration and a physical controller appear as conditions, examples or settings. They provide no device measurements. A grid step has no fixed relationship to the size of a location. Engine simulation, human playtests, screen reader testing and certification remain open.

## Materials

The documents reference 36 distinct external links. The [research guide](research.md), [introduction](intro.md) and [saves guide](saves.md) distinguish reference material from project decisions. The art experiment uses an original story. Code draws the lighthouse and movement grid.

The [hall illustration](demo/belfry.webp) measures 1672 × 941 pixels and was created with the built-in ImageGen tool. It is stored as WebP at the original resolution to reduce the download size. Code supplies the labels, indicators and button responses independently of the background. The illustration is a concept for this sandbox. It has no measured geometry or render from a game level.

<details>
<summary>Original illustration prompt</summary>

```text
Use case: stylized-concept
Asset type: original cinematic key art background plate for the main menu of a premium 3D adventure game, wide landscape 16:9 composition, no graphical overlay.
Primary request: Inside the belfry of a huge weathered tidal watchtower above the sea at dusk. View from the dark interior through a tall carved stone arch onto layers of misty blue islands, a tiny distant spire and clouds lit by a quiet strip of warm light. One beautiful monumental aged bronze bell hangs behind the arch, just inside the opening, cleanly silhouetted against the glowing sky. Its sculpted rim has narrow worn brass inlays with a motif of geometric stars, touches of deep teal verdigris. Heavy iron suspension with short chains visibly anchored in a solid overhead beam, single iron clapper slightly below the rim. A worn shallow stone step and a tiny warm lantern with a subtle reflection suggest the way to it. Maritime mystery, restrained, still and poignant.
Composition: the bell is the single clear focal point, at 72 percent of frame width, center at 41 percent height. The luminous arch and outside world are entirely on the right. Preserve the entire left 42 percent as continuous very dark midnight navy stone in deep shade with minimal soft texture and no bright details or lights, usable as quiet negative space. The sightline from the lower center leads to the bell. Architectural depth and dramatic scale.
Style: art-directed stylized high-end 3D game environment, tactile textures with a painterly finish, unified shadow masses, elegant silhouette, atmospheric perspective, luminous light through sea haze. Deep blue, teal, restrained honey gold reflections.
Avoid all text, runes, letters, interface elements, borders, logos, watermarks, figures and characters. No collages. One full-bleed environmental artwork.
```

</details>
