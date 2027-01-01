---
title: One seed, one island: world generation in Wildlands
date: 2026-12-23
description: How Wildlands builds islands from a seed with Godot's noise generator, and keeps old saves loading the same map.
tags: [games, godot, procedural-generation]
---

> **Update, 1 January 2027:** this post describes an earlier version of the map. Wildlands is now one endless world, with no edges and no raft ending. The seed, the small saves and the generator version still work as described here. [See the game as it is today](/projects/wildlands).

Wildlands is my pixel-art survival game, built with Godot 4. Each island comes from a single number, the seed.

## Shaping an island

`FastNoiseLite` provides simplex noise for the height of each cell. I then subtract more the further a cell is from the centre, which pushes the edges under water. A second noise layer bends the borders between the warm and cold regions.

## Saving very little

Because the same seed gives the same world, a save does not need the whole map. It keeps the seed and the changes made to it.

## The catch

Changing the generator changes what an old seed produces. When I added smoother coastlines and more space between objects, I versioned the generator so that older saves keep their old map.

## What sits on top of the map

The island is only the stage. You gather materials, craft better tools, watch your hunger, fight and fish through a day and night cycle, and finally build a raft to leave.

Items and recipes are defined in JSON files, so adding a tool or changing a cost is a data edit and not a code change.

## Why determinism is worth protecting

A seeded world is easy to reproduce. If something looks wrong on one island, the seed brings the same island back. That only holds while the generator stays the same, which is the reason for versioning it. It is a small piece of bookkeeping that keeps someone's saved game from changing under their feet.
