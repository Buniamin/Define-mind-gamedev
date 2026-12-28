# Define-mind-gamedev

**Version 0.1 · English edition · [MIT](LICENSE)**

[Try the offline demo](https://github.com/Buniamin/Define-mind-gamedev/releases/download/v0.1/Tower-of-Silence.html) · [Download version 0.1](https://github.com/Buniamin/Define-mind-gamedev/releases/tag/v0.1) · [Share feedback](https://github.com/Buniamin/Define-mind-gamedev/issues/new?template=feedback.yml)

Four independent skills help a game creator and a coding agent work through a player’s experience. Start with a moment you can describe. Try one meaningful change in a small scene, keep the parts that work and check the result after putting the pieces together.

> “I want to hear the Keeper’s warning before I decide whether to ring the bell. If I pause in the middle, I want to understand the warning when I get back.”

That request gives the team a route to build, a sound to protect, a musical decision and a pause behavior to check. You can use any one of the four skills on its own.

| Skill | Start here | A first request |
|---|---|---|
| [game-location](skills/game-location/SKILL.md) | [Game3D · 1.0 RC1](skills/game-location/references/Game3D/README.md) | “Block out the route to the bell. Show where the exit becomes visible. Keep the doorway clear.” |
| [game-music](skills/game-music/SKILL.md) | [GameMusic · draft 0.1](skills/game-music/references/GameMusic/README.md) | “Compare silence at the entrance with an early choir. Keep the warning clear in the mix.” |
| [game-sound](skills/game-sound/SKILL.md) | [GameSound · draft 0.1](skills/game-sound/references/GameSound/README.md) | “Help me record the Keeper myself. Keep the original and show me how to compare two takes.” |
| [game-ui](skills/game-ui/SKILL.md) | [GameUI · draft 0.2](skills/game-ui/references/GameUI/README.md) | “Let me change the interact key before play, try it, then come back tomorrow with that key still working.” |

The package version is 0.1. Each handbook keeps its own revision. All four handbooks, examples and supplied tools are included in this edition.

## Case study: Mars spaceport

![Early blockout of the spacecraft landing pad in Nox Alpina](docs/case-studies/mars-spaceport/images/spaceport-pad.png)

Can a spacecraft landing on the surface disturb the underground tunnels of a fictional Mars base? This project experiment moves from Blender geometry to source scenarios, wave-propagation checks and a deliberately rejected numerical model. [Read the illustrated case study](docs/case-studies/mars-spaceport/README.md).

## Install with npx

Open a terminal **in your game folder**. You’ll need Node.js with npm and npx. To choose which skills to add, run the [skills CLI](https://github.com/vercel-labs/skills/blob/main/docs/commands.md).

```sh
npx skills add Buniamin/Define-mind-gamedev
```

To see what is available without installing, add `--list`. To install just one skill for Codex, use its name from the table.

```sh
npx skills add Buniamin/Define-mind-gamedev --skill game-location -a codex --copy
npx skills list -a codex
```

For all four skills at once, use the following command instead of the single-skill install.

```sh
npx skills add Buniamin/Define-mind-gamedev --skill '*' -a codex --copy
```

The CLI can prompt before installing or replacing files. With these Codex options it copies the selection under `.agents/skills/` and records the source in `skills-lock.json`. Open that game folder in Codex. Try one request from the table. The agent can start with a short `SKILL.md` and open individual guides as needed.

### Install from a local copy

Unpack [the version 0.1 ZIP](https://github.com/Buniamin/Define-mind-gamedev/releases/download/v0.1/Define-mind-gamedev-0.1.zip) alongside your game folder. Run these commands from inside the game folder. Adjust the path if you chose a different location.

```sh
npx skills add ../Define-mind-gamedev --list
npx skills add ../Define-mind-gamedev --skill game-location -a codex --copy
```

## Try a scene without installing anything

![Tower of Silence on first launch, with Start game, Saves and Settings beside the bell](docs/tower-of-silence.jpg)

[Download Tower of Silence as one HTML file](https://github.com/Buniamin/Define-mind-gamedev/releases/download/v0.1/Tower-of-Silence.html) and open it in a browser. If you already unpacked or cloned the repository, open the [demo entry point](skills/game-ui/references/GameUI/demo/index.html) from disk.

Choose **Settings → Controls → Interact**, press F and select **Swap**. Choose **Test layout**. Press W twice, D twice and F once. Go back, apply your changes and use the same key in the lesson. Try [the next task](skills/game-ui/references/GameUI/lab.md) or read [what was tested](skills/game-ui/references/GameUI/evidence.md).

The demo works offline. Its menus and default captions are in English. Russian is a second subtitle option. Saves use a separate English-edition browser storage key when available. The demo is silent. Display modes, cloud replies and the on-screen gamepad are simulations.

## Tell me how it went

Tried one step? That’s enough. What did you try, what happened and what would you keep or change? A single sentence is welcome, even if everything worked.

- [Leave a quick note on GitHub](https://github.com/Buniamin/Define-mind-gamedev/issues/new?template=feedback.yml). This is public.
- Email [shapeofquant@gmail.com](mailto:shapeofquant@gmail.com) for private feedback.
- Find me on X (Twitter) at [@Buniamin117](https://x.com/Buniamin117).

If you’re reporting a problem, the skill name, agent and tool version help. Please leave out personal data, access keys, private project files and recordings you do not have permission to share.

## Start a new project

For a fresh location workspace, run these commands from the parent folder **before** installing any skills into the new game. Choose a directory that does not exist yet.

```sh
GUIDE="Define-mind-gamedev/skills/game-location/references/Game3D"
python3 -B "$GUIDE/tools/init.py" "$PWD/FirstGame" HALL-01 EXIT-01
cd FirstGame
npx skills add ../Define-mind-gamedev --skill game-location -a codex --copy
```

This optional Python 3.9+ step creates a brief, a location record, zone folders, a checklist and a working copy of the guide. Create the scene and engine project separately. For an existing game, keep its structure, use the local installation above and copy only the forms you need.

## Work with a team

Use one shared revision and give each file a single editor. Give the boundary between neighboring zones one owner and one shared allowance. Ask each contributor for a change, an observation and the remaining uncertainty. Have the integrator repeat the player’s route in the assembled version. One person can take these roles in sequence. The kit starts no agents.

[Team diagram and workflow](skills/game-location/references/Game3D/team.md) · [Example work orders](skills/game-location/references/Game3D/example/issue.md) · [Interface handoff](skills/game-ui/references/GameUI/handoff.md)

## Check a working copy

Run a row’s commands from the linked module directory. Keep outputs in a working copy outside the installed skill.

| Module | Check | What it covers |
|---|---|---|
| [Game3D](skills/game-location/references/Game3D/verification.md) | `python3 -B tests/test_kit.py` and optionally `python3 -B tests/blender.py blender` | Data, assignments and a sample opening. The second command needs Blender with FBX support. Unity runtime checks remain open. |
| [GameMusic](skills/game-music/references/GameMusic/lab.md) | Follow the listening trials with your own material. | Score and in-game mix. The package contains no music recordings. |
| [GameSound](skills/game-sound/references/GameSound/preview.md) | `python3 -B tools/test_assemble.py` | WAV assembly with temporary test data. Human performances require a separate listening session. |
| [GameUI](skills/game-ui/references/GameUI/evidence.md) | `node --test checks.cjs`, `node contrast.cjs` and `node build.cjs --check` | Screen transitions, selected contrast pairs and derived files. `node build.cjs --write` regenerates the catalog and `dist/Tower-of-Silence.html`. |

## License

Copyright (c) 2026 Buniamin Borlakov. The [MIT License](LICENSE) travels with each skill. External references, software, recordings and libraries have their own terms.
