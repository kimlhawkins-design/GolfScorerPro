import type { Course } from '../courses/courses'
import { scoreLabel, stablefordPoints, strokesReceived, teeDistance } from '../scoring'
import type { Player, Scores } from '../types'

export function HoleScoringPanel({
  course,
  players,
  scores,
  hole,
  onScore,
  onNext,
  onPrevious,
}: {
  course: Course
  players: Player[]
  scores: Scores
  hole: number
  onScore: (playerId: string, hole: number, strokes: number) => void
  onNext: () => void
  onPrevious: () => void
}) {
  const par = course.par[hole - 1]
  const mensDistance = teeDistance(course, 'mens', hole)
  const womensDistance = teeDistance(course, 'womens', hole)
  const si = course.tees.mens.strokeIndex[hole - 1]

  return (
    <section className="round-hero-card">
      <div className="hole-nav-row">
        <button onClick={onPrevious} disabled={hole === 1}>←</button>
        <div>
          <p className="eyebrow">Now scoring</p>
          <h1>Hole {hole}</h1>
        </div>
        <button onClick={onNext} disabled={hole === 18}>→</button>
      </div>

      <div className="hole-map-large">
        <div className="hole-map-overlay">
          <div><span>Par</span><strong>{par}</strong></div>
          <div><span>Index</span><strong>{si}</strong></div>
          <div><span>Men</span><strong>{mensDistance} m</strong></div>
          <div><span>Women</span><strong>{womensDistance} m</strong></div>
        </div>
        <span className="map-tee" />
        <span className="map-route" />
        <span className="map-green" />
      </div>

      <div className="score-entry-list">
        {players.map((player) => {
          const current = scores[player.id]?.[hole]
          const playerSi = course.tees[player.tee].strokeIndex[hole - 1]
          const points = stablefordPoints(current, par, player.handicap, playerSi)
          const shots = strokesReceived(player.handicap, playerSi)
          return (
            <article className="score-entry-card" key={player.id}>
              <div className="player-avatar">{player.name.slice(0, 1).toUpperCase()}</div>
              <div className="score-player-details">
                <strong>{player.name}</strong>
                <span>Hcp {player.handicap} • {player.tee === 'mens' ? "Men's" : "Women's"} • +{shots} shot{shots === 1 ? '' : 's'}</span>
              </div>
              <button className="score-button" onClick={() => onScore(player.id, hole, Math.max(1, (current ?? par) - 1))}>−</button>
              <div className="score-display">
                <strong>{current ?? '—'}</strong>
                <span>{current ? `${scoreLabel(current, par)} • ${points ?? 0} pts` : 'Tap +'}</span>
              </div>
              <button className="score-button score-button-plus" onClick={() => onScore(player.id, hole, (current ?? par - 1) + 1)}>+</button>
            </article>
          )
        })}
      </div>
    </section>
  )
}
