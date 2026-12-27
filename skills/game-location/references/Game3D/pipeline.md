# From an idea to a small playable game

Game3D covers the space and its transfer into the game. The brief, events and acceptance checklist connect that work with code, UI, audio and release. Start with one complete interaction. Repeat only the stages each new zone needs.

| Stage and owner | Work | Ready to proceed when |
|---|---|---|
| 0 · Creator | Complete the [brief](templates/brief.md), choose a platform, set limits and trim scope | You can show exactly how to finish and retry |
| 1 · Design | Sketch the route, actions, errors, exit, interface and feedback | Another person can walk through the scenario on paper, including failure |
| 2 · Layout | Copy the [location record](templates/LOCATION_3D_MODEL.md) into the new location folder. For an existing location, index its current sections. Start with 0, 1, 4–6, 9 and 11–14 | The route has a coordinate frame, connected entrances and criteria. Each boundary has an owner |
| 3 · Blockout | Run the [calibration](lab.md), build simple volumes and use the actual camera and controller | The goal is visible. Test the interfaces and a forbidden route |
| 4 · Playable slice | Implement input, responses, state persistence, a visible goal, an ending and restart in the [engine](unity.md) | A new player can finish on the target build without help from the creator |
| 5 · Production | Issue [work packages](team.md) for modules, materials, lighting, VFX, sound, UI and code. Replace placeholders by ID | Each swap preserves the route, cues and budget. Rights are accounted for |
| 6 · Integration | Connect zones. Test exits, loading, settings, recovery, negative cases and performance | All required rows of the [checklist](templates/release.md) have evidence |
| 7 · Release | Build from a fixed revision. Check a clean install, instructions, licenses, saves and rollback | Deliver the exact artifact tested. The creator decides whether to publish |

## A possible end-to-end trial

The player needs to leave a dark workshop. A sign above the door shows a broken circuit. A cable leads to the breaker panel. Interacting with the panel restores power, the door opens and crossing the threshold triggers the ending. An icon and a label repeat the information conveyed by the light. Pressing again does not restart the opening sequence. Replace this example if your game calls for a different experience.

| State | Action | Observable outcome |
|---|---|---|
| No power | Try to leave | The door and its collider block passage. A hint is available |
| Power restored | Operate the panel | One event changes the indicator and sound. The door starts moving |
| Opening | Stand in the doorway or pause | Prevent trapping. The visible door and physics agree on resume |
| Open | Cross the exit from inside the room | The ending plays once. Retry is available |
| Finished | Restart | Events, door, position, hints and sound reset |

Before production, decide whether progress persists between sessions. If it resets, make that an explicit requirement. Save a state ID and data version. On load, restore logic first, then presentation and access. Test loading during an event separately.

If the player bypasses the door, check geometry and layers. If they miss the panel, examine the player's view, readability and cue timing. If the route breaks only on return, reproduce the load sequence. Send each defect to the owner of the specific fact involved.
