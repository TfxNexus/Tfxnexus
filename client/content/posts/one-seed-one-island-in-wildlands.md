---
title: One seed, one island: world generation in Wildlands
date: 2026-12-23
description: How Wildlands builds islands from a seed with Godot's noise generator, and keeps old saves loading the same map.
tags: [games, godot, procedural-generation]
---

Wildlands is my pixel-art survival game, built with Godot 4. Each island comes from a single number, the seed.

## Shaping an island

`FastNoiseLite` provides simplex noise for the height of each cell. I then subtract more the further a cell is from the centre, which pushes the edges under water. A second noise layer bends the borders between the warm and cold regions.

## Saving very little

Because the same seed gives the same world, a save does not need the whole map. It keeps the seed and the changes made to it.

## The catch

Changing the generator changes what an old seed produces. When I added smoother coastlines and more space between objects, I versioned the generator so that older saves keep their old map.
