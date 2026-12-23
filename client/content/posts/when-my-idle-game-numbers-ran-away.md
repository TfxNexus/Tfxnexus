---
title: When my idle game's numbers ran away
date: 2026-12-23
description: Two balance problems in Deepforge: multipliers that applied twice, and tapping that left idle players far behind.
tags: [games, javascript, balance]
---

Deepforge is my idle mining game, written in plain HTML, CSS and JavaScript. Idle games are mostly multipliers, so a small mistake in a formula grows very fast.

## Multipliers that applied twice

A tap pays a hand part plus a share of what the crew produces. The crew share already included the Starlight, Core, relic, award and zone bonuses, and the tap formula multiplied by them again. The bonuses were squared and the economy overflowed. The fix was to apply them to the hand part only.

## Active against idle

A simulator later showed an active player passing 1e47 lifetime ore in 10 hours, while an idle one had about 1e8. I slowed the pacing so that idling and planning matter more than clicking.

## What made it manageable

The formulas now live in `rules.js`, apart from the screen code. The game, the tests and the simulator all use that file, so I can check a change without playing for hours. You can [try the game](https://tfxnexus.github.io/Deepforge/).

## Time away has to count, within limits

An idle game should reward coming back. Deepforge pays offline ore from the crew's rate per second, at a reduced share of normal speed, and only up to a time cap. It starts at eight hours, and upgrades raise both the cap and the share.

The cap matters for balance. Without it, leaving the game closed for a month could beat playing it.

## What I would watch for next

Every new bonus raises the same question: where does it apply, and has it already been counted? Writing that down next to each formula is cheaper than finding out from the totals. A simulator run after a balance change shows how far apart the active and idle players have drifted.
