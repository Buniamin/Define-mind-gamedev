# Case study: a Mars spaceport and its underground tunnels

[Back to Define-mind-gamedev](../../../README.md) · [Game3D workflow](../../../skills/game-location/references/Game3D/README.md) · [Original post](https://x.com/Buniamin117/status/2137455274860638530?R5=MVmc8k13Eeswozaa1aU&s=20)

**An engineering-driven experiment in AI-assisted game development.** What happens underground when a spacecraft lands on the surface of a fictional Mars settlement?

![A spacecraft on an early Blender blockout of the spaceport pad, with its service tower and access road](images/spaceport-pad.png)

The Nox Alpina game location contains a surface spaceport and a network of deep tunnels, caverns and industrial spaces. The design question was not just how the landing pad should look, but whether the placement of that pad, its load transfer and the underground structures should be investigated together. The experiment predates the public Game3D kit; the selected project drawings illustrate the practices that informed it. This is an exploration for a fictional world, not a real landing-site assessment.

## 1. Start with the actual spatial model

Before choosing a calculation model, match the surface source and underground receivers in a common coordinate frame. Compare candidate positions against the same registered sections. A drawing that looks complete in one projection is not necessarily a closed solid.

![Six matched vertical cuts between candidate pads and underground receiver points; missing surface hits are marked](images/matched-sections.png)

*SP-GND04 / R277.* The preserved sections expose gaps in surface observations and open mesh edges. The sections establish geometry, not geology or structural capacity.

## 2. A valid mesh can still be unsuitable for analysis

![A tetrahedral rock mesh surrounding the HALL cavity and its failed transient quality check](images/rock-mesh.png)

*SP-GND16.* The surrounding rock mesh had **44,065 tetrahedra** and **11,279 nodes**. It covered 9,510 source cavity facets and passed a volume consistency check. Yet 2,689 elements (about 6.1%) failed the trial mean-ratio quality screen; the smallest tetrahedral altitude was about 0.0021 mm. The next check rejected the mesh for direct transient analysis. A geometrically consistent mesh is not automatically a useful wave-propagation discretization.

Rather than treating that failure as a reason to hide the result, the study moved to a simpler mathematical control for shear-wave travel, reflection and transmission.

![Comparison of numerical and analytical shear-wave traces and passing grid spacings](images/shear-wave-benchmark.png)

*SP-GND19.* A 3.2 km one-dimensional benchmark compared numerical traces against an exact reference, checking crest timing, amplitude and waveform. One apparently acceptable grid failed after the time step was halved. The accepted test spacings were candidates for subsequent checks, not an accepted three-dimensional site mesh.

## 3. Keep the loading scenario separate from the response

![Three hypothetical normalized touchdown force histories, including a longer stroke and opposed-pair contact](images/touchdown-source.png)

*SP-GND88.* Three prescribed touchdown histories use a normalized force per kilogram of vehicle mass. In these illustrative cases, the reference peak total contact is 6.60 N/kg and the longer-stroke trial is 4.49 N/kg. The opposed-pair case redistributes the same peak total across fewer initially loaded feet. These histories are assumptions, not flight loads derived from a vehicle model.

In an earlier matched comparison (SP-GND59/60), the order in which the four feet touched down mattered: replacing individually phased forces by their total introduced up to 14.79% error in the tested regional transfer cases. That is why the individual source positions and timing were retained.

## 4. Compare candidate sites under matching assumptions

![Plan of three candidate landing positions and ranges of calculated relative displacement at registered underground points](images/matched-network.png)

*SP-GND63.* SP-A is the visual landing position in the scene. SP-B and G30-01 are alternatives examined in the calculation. The same synthetic pulse and phase cases were replayed across 18 registered receiver points, two hypothetical homogeneous elastic media and five frequency bins from 0.25 to 1.25 Hz. Different receivers favored different sites; there was no established global best location.

The quantities in this drawing are intact-medium displacements at selected points, not stress at excavation walls. A later local HALL calculation showed why this distinction matters.

![Wall-stress numerical qualification table; free-wall residuals remain high despite small mesh-to-mesh changes](images/wall-stress-check.png)

*SP-GND62.* The wall stress screen remained a **FAIL**: the maximum free-wall traction residual was roughly 91% of the incident traction RMS, even though the largest matched mesh change was less than 5%. Small change on mesh refinement alone did not certify the boundary condition.

## 5. Test a change before committing to the geometry

Would a wider foundation load-spreading area necessarily make the underground response much smaller? SP-GND89 introduced two virtual load-transfer maps for SP-B, with 6 m and 14 m square areas per foot. Both kept the same force histories. SP-GND90 compared their effect.

![Frequency-dependent difference between the calculated fields for 6 m and 14 m square transfer areas](images/square-transfer.png)

*SP-GND90.* The largest relative difference in complex displacement vectors was approximately 0.054% at 1.25 Hz across the tested points, cases and media. In this conditional intact-medium model, a larger prescribed pressure footprint changed the distant field very little. This result does not describe actual foundation pressure, local wall stress, time-domain peaks or rock/support capacity. It does not approve the pad or determine a safe separation.

## What the workflow made possible

| Practice | Why it mattered here |
| --- | --- |
| Registered coordinates and section IDs | Source positions, tunnel receivers and local checks referred to the same geometry. |
| Separate purpose-built representations | The Blender model, geometric rock mesh, wave controls and local stress models answered different questions. |
| Prediction and measurement recorded separately | Prescribed touchdown and material assumptions remained visible alongside calculated results. |
| Negative controls and explicit limits | Failed mesh and wall checks prevented premature acceptance. |
| Small, matched alternatives | Changes in load timing and spread could be examined without replacing the entire scene. |

For a game creator, this process can inform which design alternatives deserve a closer look, where landing-related events might be explored, and which assumptions must remain open. It does not require every scene to become an engineering project. The [game-location skill](../../../skills/game-location/SKILL.md) starts with a single player route; use more detailed representations only when the design question needs them.

**Scope and status:** The images are selected, archived project evidence, not a standalone solver or reproducible numerical benchmark distributed with this repository. The scene depicts an illustrative landing; the computations did not establish a site selection, validated material properties, actual vehicle load, approved stand-off distance, support capacity or collapse assessment. The kit's own small, runnable geometry calibration is described in its [verification page](../../../skills/game-location/references/Game3D/verification.md).
