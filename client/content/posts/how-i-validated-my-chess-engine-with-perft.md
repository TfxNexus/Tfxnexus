---
title: How I validated my chess engine with perft
date: 2026-12-21
description: Perft counts every legal move sequence to a fixed depth. Here is how it checks the Knightfall rules engine.
tags: [chess, testing, algorithms]
---

A chess engine can look right while hiding rules bugs. Castling through check, en passant that exposes your own king and promotions that capture are all rare in normal play, so ordinary testing misses them. Perft is the test that does not.

## What perft is

Perft, short for performance test, walks the tree of legal moves from a position to a fixed depth and counts the leaf nodes. Depth 1 is the number of legal moves, depth 2 is every legal reply to each of those, and so on.

The useful part is that the correct totals for well known positions are published. From the starting position the counts are 20, 400, 8,902 and 197,281 for depths 1 to 4. If my move generator returns a different number for any of them, it has a bug, and the size of the gap tells me something about which rule is wrong.

## The suite in Knightfall

The Knightfall rules engine is tested against six positions, each with several depths:

- The starting position, depths 1 to 4.
- Kiwipete, a busy middlegame full of castling and pins, depths 1 to 3.
- Four more positions from the published perft collection that target promotions, en passant, castling rights and checks, at depths 3 or 4.

The whole suite runs inside the normal Vitest run, so every change to the engine is checked against it, and CI repeats the check on GitHub Actions.

## Why counts catch so much

A wrong count at depth 1 points at move generation for that position. A correct depth 1 with a wrong depth 3 usually means the engine mishandles state that only matters later, such as castling rights or the en passant square after a move is made and undone. Because each node must be reached by legal moves only, a move that wrongly leaves the king in check shows up as an extra node.

## Two checks beyond node counts

Perft also exercises make and undo move thousands of times, which makes it a good place to test other invariants. The suite checks that the incremental Zobrist hash matches a full recompute after every move in a Kiwipete tree, and that a FEN string round trips back to itself. Both are things the search relies on, so it is cheaper to know now that they hold.

## What it does not prove

Perft only proves that the legal moves are right. It says nothing about whether the search picks good ones or whether the evaluation is sensible. For that, Knightfall has its own tests on the search and the interface. You can run perft yourself on the [project page](/projects/knightfall-chess).

## Where the search begins

Once the move counts are right, the search can rely on them. Knightfall uses negamax with alpha-beta pruning, which skips replies that cannot change the decision.

Iterative deepening searches one move deep, then two, and so on, so there is always a finished answer when time runs out. A transposition table remembers positions reached by different move orders, which is why the hash check above matters: a wrong hash would hand back the result for another position.

Quiescence search keeps looking at captures after the normal depth ends. Without it, the engine could stop in the middle of an exchange and think it had won a piece.
