import { Position } from './position'
import { perft } from './perft'

self.onmessage = ({ data: { fen, depth } }) => {
  for (let d = 1; d <= depth; d++) {
    const start = performance.now()
    const nodes = perft(new Position(fen), d)
    self.postMessage({ depth: d, nodes, ms: performance.now() - start })
  }
}
