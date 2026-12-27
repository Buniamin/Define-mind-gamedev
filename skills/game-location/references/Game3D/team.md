# Coordinating a large team

This workflow borrows four practices from construction projects. Issue work by discipline, keep a coordinated model, inspect work before it is covered and record what was actually built. One person can take several roles in sequence. Say so if there was no independent review.

![Work orders, handoffs and the return path for defects](visual/team.svg)

## Who makes each decision?

| Role | Responsible for | Hands off |
|---|---|---|
| Client / game director | Intent and changes in scope or quality | Priorities and win conditions |
| Project lead | Schedule, queue and resource conflicts | Work packages, assignment periods and dependencies |
| Lead designer | Master plan, coordinate frames, principal dimensions and shared margins | Approved baseline and versioned interfaces |
| Zone lead | Neighbors, local composition and sequence | Work orders for isolated parts and local assembly |
| Specialists | Their source files for geometry, environment, light, sound, logic or physics | Version, changes and self-check |
| Integrator | Exclusive write access to the combined scene at their level | Reproducible candidate and list of replacements |
| Independent reviewer | Test plan, measurements and findings | Results against each criterion, leaving the candidate intact |
| Release lead | A specific build and the recovery path | Release or return for rework |

For a small task, name the author, reviewer and file. A hundred agents can share a much smaller number of work areas. Assign one parallel job per independent result. Other participants can investigate distinct hypotheses with read-only access. Put one person in charge of the summary to avoid duplicate reports.

## Preparing the handoff

1. Divide the world into routes and zones, then divide each zone by deliverable. Separate shared foundations, module libraries and global settings first. Assign one writer per file in each wave. To edit two collections in the same binary file, use separate copies and a single integrator.
2. Freeze issued inputs as read-only. Give each worker a folder or repository worktree of their own. For Unity, isolate the import cache too. Deliver each asset with its `.meta` file and preserve its GUID. Prevent concurrent writes to a prefab, scene, shared table, ProjectSettings, packages or baked data.
3. Assign an [interface owner](templates/interface.md) with responsibility for both sides. Account for tolerances and costs once per visibility or loading region. Include boundary zones in both checks. The integrator measures frame time in the combined build. Adding local frame rates gives no meaningful result.
4. The coordinator fills out a copy of the [work register](example/board.json), checks it and issues only eligible [work orders](templates/job.md). Each worker gets the relevant part of their zone, the versions of adjacent boundaries and one method link. For several zones, use local registers with distinct file roots. In the top-level register, represent each zone as one delivery with its budget and cross-zone interfaces.
5. Review the supporting outline, collision geometry and route in the open assembly before adding detail. Save a plan and section while the structure is visible. Check actual clearance and visibility again after adding finishes.

## What the register checks

From the Game3D directory, run `python3 -B tools/board.py example/board.json`. The `base` and `interface` fields bind all work to one snapshot. Put relative paths in `writes` and hierarchical keys for object or property ownership in `claims`. Use the same key for a shared fact in every package. For each key, specify `capacity`, `reserve` and `cost` as integers in the same unit. An omitted cost counts as an explicit zero. Check that the estimate is complete before assigning work.

- `waves` shows dependency order. `eligible` lists IDs that can start now. `unassigned` gives the remainder after the reserve and all work orders.
- The coordinator advances each job from `ready` → `active` → `submitted` → `accepted`. The last two states require a `delivery` such as `"W-v2"`. Accept a specific immutable version. Dependent work can start once every input is accepted. Use `hold` to suspend assignment. Accepting an order covers only that delivery.
- A new input version invalidates dependent assignments. Put the affected branch on `hold`, remove old delivery IDs from the current issue, retain the log, update the baseline and review boundaries before reissuing work. To write the same file again, start another wave from the accepted version.
- Exit code 2 blocks assignment for conflicting paths, claims, baselines or budgets, dependency cycles, premature starts or missing independent review of the chain. The script checks declarations. It cannot lock files, resolve symlinks, match GUIDs, start agents or verify identities. Keep separate copies and serialize writes.

## Assembly and conflict resolution

One coordinator updates the register. Workers submit separate immutable deliveries. With exclusive write access, the integrator checks the assignment immediately before writing. Assemble foundations first, then details, interactive objects, physics and lighting. Deliver the candidate with the expected instance list from the order. After reopening it, the reviewer checks for both missing and unexpected items, checks cross-zone connections and follows the route. Run the negative test on a copy.

If you discover a manual R2 edit while working from R1, stop only the dependent work. Prepare a decision request with the ID, both states, measurement, affected tasks and options. The lead designer resolves interface questions. The game director decides changes to the goal. If a worker leaves, revoke write access, keep their copy and assign a replacement from the last accepted baseline. Treat a late delivery as a proposal. If a candidate fails, return to the previous accepted release and reissue the affected branch. Never roll back another person's working folder.
