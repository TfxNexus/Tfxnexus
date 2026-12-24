// Browser demo of Wildlands' island rules (data/climate.json). The noise differs from
// Godot's FastNoiseLite, so a seed does not give the same island as the game.
export const SIZE = 192

const hash = (x, y, seed) => {
  let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(seed, 1274126177)
  h = Math.imul(h ^ (h >>> 13), 1103515245)
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296
}

function noise(x, y, seed, frequency) {
  let sum = 0, total = 0
  for (let o = 0; o < 4; o++) {
    const px = x * frequency * 2 ** o, py = y * frequency * 2 ** o
    const ix = Math.floor(px), iy = Math.floor(py)
    const fade = t => t * t * (3 - 2 * t)
    const fx = fade(px - ix), fy = fade(py - iy)
    const at = (dx, dy) => hash(ix + dx, iy + dy, seed + o)
    const v = (at(0, 0) * (1 - fx) + at(1, 0) * fx) * (1 - fy) + (at(0, 1) * (1 - fx) + at(1, 1) * fx) * fy
    sum += (v * 2 - 1) / 2 ** o
    total += 1 / 2 ** o
  }
  return sum / total
}

export function island(seed) {
  const map = new Array(SIZE * SIZE)
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      const d = Math.hypot(x - SIZE / 2, y - SIZE / 2) / (SIZE / 2)
      const h = noise(x, y, seed, 0.03) + 0.3 - d * d
      const temp = (y - SIZE / 2) / (SIZE / 2) + noise(x, y, seed + 11, 0.025) * 0.35
      const wet = noise(x, y, seed + 23, 0.022)
      let tile = h < -0.15 ? 'water' : h < -0.02 ? 'sand' : h < 0.3 ? 'grass' : h < 0.42 ? 'forest' : 'rock'
      if (tile === 'grass' || tile === 'forest') {
        if (temp < -0.35) tile = 'snow'
        else if (wet > 0.2) tile = 'swamp'
        else if (temp > 0.35) tile = 'desert'
        else if (wet > -0.02 && hash(x, y, seed) < 0.4) tile = 'forest'
      }
      map[y * SIZE + x] = tile
    }
  }
  return map
}
