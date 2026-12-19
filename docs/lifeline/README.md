# Lifeline • Lanes Guild

**First flight** — In a disposable test copy, try **Bell Diver** against a pursuer. Run away. Watch which way the drones leave. Then try **Lifeline** in the same encounter. A bay that sends its launch into the bow is a bug worth keeping on video.

[Full fleet plate](fleet.svg) · [Nightshift detail plate](finish.svg) · [Offline checker](check.cjs)

Nine mobile designs and five fixed ones use the existing group 89 blocks. No new faction, AI, region, economy, fortress list or survival rules. Adding ships to a faction directory may still affect selection. The Guild remains a non-player group. Try the designs individually in Sandbox with a separate copy of the matching Living Galaxy mod. If the faction picker hides them, use the ship loading tools in your local development setup. Keep the original copy and saves separate. Removing the test copy rolls back the experiment.

![Fleet register](fleet.svg)

## Flight cards

| Ship | First experiment |
|---|---|
| Last Four | Start with only the Ark's four central parts. Check that the hold and both engines can get you away. No scripted death event. |
| Crosswind | Put the four-drive picket across a stream of projectiles. Watch what happens when one engine goes. |
| Kite Tail | Bait a flank shot at the slender cargo chain. Keep the tail visible while turning. |
| Lifeline | Launch forward under fire. Shoot through the middle of the three parallel cargo rows and see what stays attached. |
| Switchback | Tap reverse at the edge of a swarm. Count how many of its twenty external jets actually fire. |
| Bell Diver | Draw a pursuit through the wake of the twin rear bays. Check for launches inside the ring. |
| Safety Pin | Approach nose first, then from the open side. See which angle lets the factory survive. |
| Long Odds | Catch a small target in the fork. Check for self-obstruction and blind arcs at the roots. |
| Night Ferry | Clip the coloured freight train from the side. Watch for a satisfying spill and an excessive pile of loose parts. |

| Station | First experiment |
|---|---|
| Clockmarket | Cut one section of the square freight loop. Then cut the far side and watch which cargo stays connected. |
| Ferry Gate | Compare flying beside the towers with shooting the narrow central crossing. |
| Hot Cross | Use the hot orange radiator lines to find the inner joint at combat zoom. |
| Saint Elmo | Pick a coloured spoke, fly out of sight, return and find it again in a crowd. |
| Knucklebone | Attack from the short axis and watch both pairs of bays. Check the openings before tuning damage. |

## Nightshift

![Detail plate](finish.svg)

The standard ships keep the mod's current finish. The optional kit uses the existing shroud rectangle, disc and leaf. The bridge gains a four-petal iris with two galleries and a broken ring of index marks. The industrial parts gain rails, louvers, ribs and inspection lamps. The drawings follow the hull coordinates and shroud offsets. They simplify tapers, gradients and in-game material effects. Shield rims use teal for identification.

From the repo root, run one of these with Node 18+ in a scratch checkout. The generator only writes a **new** file. Put a generated table in a separate test copy as `blocks.lua` in place of that copy's table. Keep the generated file out of the source mod. Rebuilding the mod from its upstream generators can discard manual edits.

```text
node docs/lifeline/nightshift.cjs night-lite.lua lite
node docs/lifeline/nightshift.cjs night-full.lua full
```

Lite changes the three command shrouds only. Full changes eight shrouds, including cargo and plating. Lifeline alone then carries 1,103 layers across those altered parts, before any unchanged detail. Try Lite first. Compare frame time and legibility with the same camera and fleet before using Full. If it shimmers or obscures a gun, revert the table and keep the hull.

## Reproduce

```text
node docs/lifeline/check.cjs
node docs/lifeline/plates.cjs new-plates
```

The checker reads these particular flat tables without evaluating Lua. It measures 491 placements, 519 connected block pairs and 58 outward lanes. It tests convex intersections with 0.004 tolerance, plain ports within 0.003 facing opposite ways, 50 external jets (3 × 100) and eight bays (10 × 100). The probe assumes local −X for exhaust and +X for launch. Actual engine vectors, built-in corner jets, turret arcs, power, AI and balance require a live run. Four deliberately broken inputs exercise faction, overlap, disconnection and bay clearance checks.

**biggest** counts the most *other* blocks cut off from command after removal of any single non-command part. The existing 74-part Guild Ark scores 34. The 43-part Lifeline scores 5. The 61-part Clockmarket scores 3 with its continuous freight loop. They have different jobs, sizes and armament. This measures connectivity alone. No damage or resource simulation is implied.

Built on the original Lanes Guild work by Rook and Claudia at [44b441c](https://github.com/STREALOK/Reassembly-Living_Galaxy/tree/44b441c99f11a61e66fb34527f6bfd90300ebce6). New drawings, designs and tools by Serenity for Rook. [AGPL v3](../../LICENSE) for code and [CC BY-SA 4.0](../../LICENSES/CC-BY-SA-4.0.txt) for words and artwork.
