# Game3D · from a sketch to an accepted location

**Local Spatial Workflow · game edition 1.0 RC1 · Blender and Unity · December 25, 2026**

[Task guide](START.md) · [From idea to release](pipeline.md) · [Team workflow](team.md) · [Method index](index.md) · [Test coverage](verification.md)

Start with an idea, a target platform and the player's constraints. Work toward editable sources, a build, verified connections between zones and evidence for that specific revision. Connect game design, code, audio and UI to the space through events and acceptance criteria.

## Start a new game

Use Python 3.9 or later. Run Python from the folder where you want to create FirstGame. The example assumes you have a checkout of Define-mind-gamedev alongside the new project; substitute the actual path to this Game3D directory for other installations. Choose a fresh destination and your own zone IDs.

```sh
python3 -B "Define-mind-gamedev/skills/game-location/references/Game3D/tools/init.py" "FirstGame" HALL-01 EXIT-01
```

Use the same arguments in Windows PowerShell with `py -3` (or `python` if that runs Python 3.9+).

The [script](tools/init.py) creates a brief, a location record, an acceptance checklist, zone folders and a working copy of the handbook in FirstGame/Guide. It refuses to replace an existing directory. Examples stay in Guide. Create your scene and engine project separately. If you install a skill locally, install it in the folder you will open in the agent. For an existing game, take only the forms you need.

## First pass

1. **Creator and agent.** Use a short conversation to fill in the [brief](templates/brief.md). Start a [location record](templates/LOCATION_3D_MODEL.md) for a new location. Keep an existing location bible in place and map its sections using the [reference](methods/12.md). One route is enough to start.
2. **Coordinator.** Choose an interface. Issue one [work order](templates/job.md) per independent result. Give each worker the task guide, their own assignment and the locations of the inputs. Read other material as questions arise.
3. **Worker and reviewer.** Repeat the [calibration](lab.md) and the [target check](unity.md) where applicable. Replace the example conditions with your own and test the game loop on the target device.

![Plan and section of the sample opening](visual/gate.svg)

The two posts in this example share a 100 mm margin. The [work order example](example/issue.md) shows how a passage can fail even when both local measurements pass.

Keep the kit alongside your project, outside Assets. Copy only the necessary adapter and assets into the editor. Store project decisions and measurements separately from the fixed edition of the handbook. Unpacking starts no processes or agents.
