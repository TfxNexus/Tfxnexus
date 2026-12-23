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
