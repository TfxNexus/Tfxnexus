---
title: Drawing my own graphs in plain SVG
date: 2026-12-24
description: How this site charts my game stats with a daily GitHub Action, a JSON file and hand-drawn SVG, with no database or chart library.
tags: [javascript, svg, testing]
---

The Games page shows how my ratings change over time. It needs no database and no chart library.

## Saving the history

Most stat APIs only report today's number, so a scheduled GitHub Action saves a snapshot every day into a JSON file in the repository. Chess is the exception: Chess.com keeps past games, so the same job can rebuild monthly ratings.

A source that fails is left out of that day. Writing zero instead would draw a crash that never happened. Because the page reads a saved file, the graphs still work while my API server is asleep.

## Turning numbers into points

An SVG line chart is mostly two small functions. One spreads the dates across the width. The other maps a value between the smallest and largest to a height, remembering that SVG counts downwards from the top. A `polyline` joins the points and a `circle` marks each one.

## When lower is better

A global rank of 100 beats 1,000, so the rank graph flips the vertical axis. That is one condition in the height function.

## The parts around the line

Each graph has a time range, line, area and table views, and buttons to hide a series. The table matters: it gives the exact numbers to anyone who cannot read the chart.
