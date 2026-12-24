// Counts the positions reachable in `depth` moves. position.js and constants.js are copied from Knightfall.
export function perft(pos, depth) {
  if (depth === 0) return 1
  const moves = pos.legalMoves()
  if (depth === 1) return moves.length
  let nodes = 0
  for (const move of moves) {
    pos.makeMove(move)
    nodes += perft(pos, depth - 1)
    pos.undoMove()
  }
  return nodes
}
