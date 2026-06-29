import type { Course } from '../courses/courses'
import { formatToPar, holesPlayed, playerPoints, playerToPar, playerTotal } from '../scoring'
import type { Player, Scores } from '../types'

export function Leaderboard({ players, course, scores, mode }: { players: Player[]; course: Course; scores: Scores; mode: 'stableford' | 'stroke' }) {
  const sorted = [...players].sort((a, b) => {
    if (mode === 'stableford') return playerPoints(b, course, scores) - playerPoints(a, course, scores)
    return playerToPar(a, course, scores) - playerToPar(b, course, scores)
  })

  return (
    <section className="panel compact-panel">
      <div className="panel-heading compact-heading">
        <div>
          <p className="eyebrow">Live</p>
          <h2>Leaderboard</h2>
        </div>
        <span className="trophy">🏆</span>
      </div>

      <div className="leaderboard-list">
        {sorted.map((player, index) => {
          const points = playerPoints(player, course, scores)
          const toPar = playerToPar(player, course, scores)
          const total = playerTotal(player.id, scores)
          const holes = holesPlayed(player.id, scores)
          return (
            <div className={index === 0 ? 'leader-row leader-row-first' : 'leader-row'} key={player.id}>
              <span className="leader-rank">{index + 1}</span>
              <div className="leader-name">
                <strong>{player.name}</strong>
                <span>{holes}/18 holes • Hcp {player.handicap}</span>
              </div>
              <div className="leader-score">
                <strong>{mode === 'stableford' ? points : total || '—'}</strong>
                <span>{mode === 'stableford' ? 'pts' : holes ? formatToPar(toPar) : '—'}</span>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
