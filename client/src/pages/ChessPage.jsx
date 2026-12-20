import { ChessApp } from '../chess/ChessApp'

export function ChessPage() {
  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="sr-only">Play chess</h1>
      <ChessApp embedded />
    </div>
  )
}
