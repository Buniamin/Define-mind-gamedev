# Handing one change to the team

[Start](README.md) · [Trial tasks](lab.md) · [Sandbox results](evidence.md)

One person can run the entire trial. In a larger group the coordinator first issues a shared transition diagram for a specific version and marks disputed boundaries. Each contributor receives only their assignment, the conditions to preserve and the relevant part of the source. The number of independent work areas and the available budget determine how many contributors are useful.

## Who can change each part

| Contributor | Area of responsibility | What to pass to others |
|---|---|---|
| Creator and lead designer | Intended impression, limits on hints and acceptable stylization | The chosen version and the decisions it leaves open. |
| Integrator | Shared screen map, input priority and build | Transitions with expected focus, baseline version and rollback point. |
| World owner and save owner | The first owns the passage of time and outcomes. The second owns the availability of saves and confirmation of writes. | Session state, profile, attempt ID and observable result. |
| Settings designer | One definition of each parameter, its scope and restoration | Effective value, trial, valid limits and failure behavior. |
| Artist, editor and sound designer | Separate sources for artwork, strings and audio | Alternatives on the same frame, terms of use and limits on changes. |
| Reviewer | An independent run on the assembled build | Where results diverged, observation, device and unresolved questions. |

Give each resource one designated editor. A transition change affects every connected screen. Agree on the new meaning with the owners first. Artwork, text and test data can proceed in parallel once their boundaries are clear. Never assign independent rewrites of the same screen to different agents. In sandbox 0.2, divide work by source file.

| Source | Scope | Follow-up check |
|---|---|---|
| [catalog.js](demo/catalog.js) | Parameters, values, dependencies and presets | Generate the [catalog](catalog.md) with the [builder](build.cjs). Check both layouts. |
| [records.js](demo/records.js) | Profiles, checkpoints, backups and preset storage replies | Restart, selection of an older save, profile switch and failure. |
| [model.js](demo/model.js) | Transitions, clocks, draft and event responses | Confirmation, cancellation, late reply and return to the initiating control. |
| [views.js](demo/views.js) and [preview.js](demo/preview.js) | One contributor assembles screens. Another prepares the preview. | Same action in Settings, the introduction, the journal and the hall. |
| [app.js](demo/app.js) and [style.css](demo/style.css) | Window events, focus, keyboard and screen layout | Small window, large text, held button and loss of focus. |
| [checks.cjs](checks.cjs) and [contrast.cjs](contrast.cjs) | Independent review | Take the old and new routes after integration. |

When adding an action, pass its semantic ID to the other contributors. All screens look up the binding centrally. If the meaning of a field changes, specify how to open an older profile. The lead integrates the edits and replays the shared route once. Regenerate derived HTML and tables from source.

If the baseline, pause rule, save format or meaning of an option changes, hold only the dependent handoff. Compare the changes, inform affected contributors and assign a retest. When replacing a shared component, first take the original route, then the new one, then a related route from another screen. If it fails, restore the last verified component and keep independent edits.

## Short record for one task

The agent completes this record. The creator need not supply a separate table. Use one action per sentence when passing instructions between agents. Use the same names for the screen, button and event throughout.

```text
Task / baseline version / contributor / authorized area
Creator’s words / intended impression / spoiler boundary
Source and context / observed facts / current assumptions
Entry / initial focus / world state / confirmed save
One change / what must stay as it is
Confirm / cancel / failure / focus destination
Check method / actual result / untested items
Creator’s decision / integrator / how to roll back / who needs to know
```

## Example investigation of UI-01

**Observation.** In sandbox 0.1, opening Pause immediately after loading could trigger an unsaved changes warning. The location was the same. The clock appeared unchanged in whole seconds.

**Cause in the model.** The comparison included milliseconds on the lab clock. They could change before the next press.

**Assignment for the state owner.** In this trial, track changes in location and outcome. Version 0.2 adds the lantern state. Keep the clock reading in the saved snapshot. Retain confirmation when the player chooses a different outcome. Leave the labels and composition intact.

**Acceptance.** Load the point by the bell. Allow 125 milliseconds to pass without input. Open Pause. Repeat after 20 seconds. Neither case calls for a warning. Load the same point and step away. Now quitting requires a warning. The [suite](checks.cjs) includes these checks.

**Limits on reuse.** In a game with a mission deadline, resource use or enemy activity, time itself changes the outcome. The world owner must identify every meaningful change. Two states can have the same room name and still differ. The demo rule applies only to this example.
