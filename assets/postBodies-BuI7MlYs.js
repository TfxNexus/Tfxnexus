var e={"how-i-validated-my-chess-engine-with-perft":`<p>A chess engine can look right while hiding rules bugs. Castling through check, en passant that exposes your own king and promotions that capture are all rare in normal play, so ordinary testing misses them. Perft is the test that does not.</p>
<h2>What perft is</h2>
<p>Perft, short for performance test, walks the tree of legal moves from a position to a fixed depth and counts the leaf nodes. Depth 1 is the number of legal moves, depth 2 is every legal reply to each of those, and so on.</p>
<p>The useful part is that the correct totals for well known positions are published. From the starting position the counts are 20, 400, 8,902 and 197,281 for depths 1 to 4. If my move generator returns a different number for any of them, it has a bug, and the size of the gap tells me something about which rule is wrong.</p>
<h2>The suite in Knightfall</h2>
<p>The Knightfall rules engine is tested against six positions, each with several depths:</p>
<ul>
<li>The starting position, depths 1 to 4.</li>
<li>Kiwipete, a busy middlegame full of castling and pins, depths 1 to 3.</li>
<li>Four more positions from the published perft collection that target promotions, en passant, castling rights and checks, at depths 3 or 4.</li>
</ul>
<p>The whole suite runs inside the normal Vitest run, so every change to the engine is checked against it, and CI repeats the check on GitHub Actions.</p>
<h2>Why counts catch so much</h2>
<p>A wrong count at depth 1 points at move generation for that position. A correct depth 1 with a wrong depth 3 usually means the engine mishandles state that only matters later, such as castling rights or the en passant square after a move is made and undone. Because each node must be reached by legal moves only, a move that wrongly leaves the king in check shows up as an extra node.</p>
<h2>Two checks beyond node counts</h2>
<p>Perft also exercises make and undo move thousands of times, which makes it a good place to test other invariants. The suite checks that the incremental Zobrist hash matches a full recompute after every move in a Kiwipete tree, and that a FEN string round trips back to itself. Both are things the search relies on, so it is cheaper to know now that they hold.</p>
<h2>What it does not prove</h2>
<p>Perft only proves that the legal moves are right. It says nothing about whether the search picks good ones or whether the evaluation is sensible. For that, Knightfall has its own tests on the search and the interface. You can try the result on the <a href="/chess">chess page</a>.</p>
`};export{e as default};