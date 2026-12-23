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
`,"one-seed-one-island-in-wildlands":`<p>Wildlands is my pixel-art survival game, built with Godot 4. Each island comes from a single number, the seed.</p>
<h2>Shaping an island</h2>
<p><code>FastNoiseLite</code> provides simplex noise for the height of each cell. I then subtract more the further a cell is from the centre, which pushes the edges under water. A second noise layer bends the borders between the warm and cold regions.</p>
<h2>Saving very little</h2>
<p>Because the same seed gives the same world, a save does not need the whole map. It keeps the seed and the changes made to it.</p>
<h2>The catch</h2>
<p>Changing the generator changes what an old seed produces. When I added smoother coastlines and more space between objects, I versioned the generator so that older saves keep their old map.</p>
`,"when-my-idle-game-numbers-ran-away":`<p>Deepforge is my idle mining game, written in plain HTML, CSS and JavaScript. Idle games are mostly multipliers, so a small mistake in a formula grows very fast.</p>
<h2>Multipliers that applied twice</h2>
<p>A tap pays a hand part plus a share of what the crew produces. The crew share already included the Starlight, Core, relic, award and zone bonuses, and the tap formula multiplied by them again. The bonuses were squared and the economy overflowed. The fix was to apply them to the hand part only.</p>
<h2>Active against idle</h2>
<p>A simulator later showed an active player passing 1e47 lifetime ore in 10 hours, while an idle one had about 1e8. I slowed the pacing so that idling and planning matter more than clicking.</p>
<h2>What made it manageable</h2>
<p>The formulas now live in <code>rules.js</code>, apart from the screen code. The game, the tests and the simulator all use that file, so I can check a change without playing for hours. You can <a href="https://tfxnexus.github.io/Deepforge/" target="_blank" rel="noopener noreferrer">try the game</a>.</p>
`};export{e as default};