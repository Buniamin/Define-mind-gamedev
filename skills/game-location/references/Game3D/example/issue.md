# GATE-01 assignment · R1

A static test for model transfer. The [specification](gate.json) owns dimensions and tolerances. The [register](board.json) assigns the work. No gameplay feature has passed review yet.

![Plan and section](../visual/gate.svg)

- The designer sets X to the right, Y along the route and Z up. The origin is on the floor at the center of the opening. Protect Floor and Lintel. West and East can grow inward only. The bottom and top faces of each post meet the floor and lintel.
- Within Y = −0.30 to +0.30 m, require at least 2.00 m clear width and 2.20 m clear height. Starting width is 2.10 m. Of the 100 mm margin, each side gets 45 mm and 10 mm stays in reserve. The other coordinates have a 1 mm tolerance. It never reduces the required clearance.
- Work order W goes to geo-west on R1. Write only to `parts/West.blend`. Moving the inner face inward by 40 mm gives X = −1.01 m. If E uses its full share, the predicted width is 2.015 m. Return W-v2, measurements of both faces and a link to the saved copy. Treat other inputs as read-only.
- If both authors independently choose 60 mm, each sees 2.04 m against the old neighbor and exceeds their allocation. The assembly has only 1.98 m left. Withdraw both changes pending the owner's decision. Even with 2.10 m between posts, a crate in the middle must cause rejection.
- After W and E, integrator M creates a new assembly. U checks import and colliders. Q reads the saved result and verifies its contents independently of the generator. A change in floor level reopens the height, both posts, the colliders and the player's spawn point for review.

Paths in the register describe planned outputs. The [actual measurement](observed.json) comes from the original R1 sample. The register makes no claim that the team has delivered its variants.
