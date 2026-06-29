import type { Course } from '../courses/courses'
import { stablefordPoints } from '../scoring'
import type { Player, Scores } from '../types'

export function Scorecard({ course, players, scores, activeHole, onHoleSelect, mode }: { course: Course; players: Player[]; scores: Scores; activeHole: number; onHoleSelect: (hole: number) => void; mode: 'stableford' | 'stroke' }) {
  const holes = Array.from({ length: 18 }, (_, index) => index + 1)

  return (
    <section className="panel scorecard-panel">
      <div className="panel-heading compact-heading">
        <div>
          <p className="eyebrow">Scorecard</p>
          <h2>Tap a hole to edit</h2>
        </div>
        <span className="muted-small">{mode === 'stableford' ? 'Points view' : 'Stroke view'}</span>
      </div>

      <div className="scorecard-scroll">
        <table className="scorecard-table">
          <thead>
            <tr>
              <th>Hole</th>
              <th>Par</th>
              {players.map((player) => <th key={player.id}>{player.name}</th>)}
            </tr>
          </thead>
          <tbody>
            {holes.map((hole) => (
              <tr key={hole} className={activeHole === hole ? 'active-hole-row' : ''} onClick={() => onHoleSelect(hole)}>
                <td><strong>{hole}</strong></td>
                <td>{course.par[hole - 1]}</td>
                {players.map((player) => {
                  const strokes = scores[player.id]?.[hole]
                  const pts = stablefordPoints(strokes, course.par[hole - 1], player.handicap, course.tees[player.tee].strokeIndex[hole - 1])
                  return <td key={player.id}>{strokes ? (mode === 'stableford' ? pts : strokes) : '—'}</td>
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
