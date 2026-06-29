import { useMemo, useState } from 'react'
import { CourseCard } from './components/CourseCard'
import { GpsPanel } from './components/GpsPanel'
import { HolePreviewGrid } from './components/HolePreviewGrid'
import { HoleScoringPanel } from './components/HoleScoringPanel'
import { Leaderboard } from './components/Leaderboard'
import { PlayerSetup } from './components/PlayerSetup'
import { Scorecard } from './components/Scorecard'
import { courses, TeeKey, totalDistance, totalPar } from './courses/courses'
import type { Player, Scores } from './types'

export default function App() {
  const [selectedCourseKey, setSelectedCourseKey] = useState('wodonga')
  const [tee, setTee] = useState<TeeKey>('mens')
  const [roundStarted, setRoundStarted] = useState(false)
  const [players, setPlayers] = useState<Player[]>([])
  const [scores, setScores] = useState<Scores>({})
  const [scoringMode, setScoringMode] = useState<'stableford' | 'stroke'>('stableford')
  const [activeHole, setActiveHole] = useState(1)

  const selectedCourse = useMemo(
    () => courses.find((course) => course.key === selectedCourseKey) ?? courses[0],
    [selectedCourseKey],
  )

  function startRound(nextPlayers: Player[], mode: 'stableford' | 'stroke') {
    setPlayers(nextPlayers)
    setScores({})
    setScoringMode(mode)
    setActiveHole(1)
    setRoundStarted(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function updateScore(playerId: string, hole: number, strokes: number) {
    setScores((current) => ({
      ...current,
      [playerId]: {
        ...(current[playerId] ?? {}),
        [hole]: strokes,
      },
    }))
  }

  if (roundStarted) {
    return (
      <main className="app-shell round-shell">
        <div className="round-topbar">
          <button className="secondary-action" onClick={() => setRoundStarted(false)}>← Home</button>
          <div>
            <p className="eyebrow">Golf Scorer Pro</p>
            <h2>{selectedCourse.name}</h2>
          </div>
          <button className="secondary-action" onClick={() => setScoringMode(scoringMode === 'stableford' ? 'stroke' : 'stableford')}>
            {scoringMode === 'stableford' ? 'Stableford' : 'Stroke'}
          </button>
        </div>

        <div className="round-layout">
          <div className="round-main">
            <HoleScoringPanel
              course={selectedCourse}
              players={players}
              scores={scores}
              hole={activeHole}
              onScore={updateScore}
              onPrevious={() => setActiveHole((hole) => Math.max(1, hole - 1))}
              onNext={() => setActiveHole((hole) => Math.min(18, hole + 1))}
            />
            <Scorecard course={selectedCourse} players={players} scores={scores} activeHole={activeHole} onHoleSelect={setActiveHole} mode={scoringMode} />
          </div>
          <aside className="round-side">
            <Leaderboard players={players} course={selectedCourse} scores={scores} mode={scoringMode} />
            <GpsPanel />
          </aside>
        </div>
      </main>
    )
  }

  return (
    <main className="app-shell">
      <section className="hero-card">
        <div className="hero-glow" />
        <div className="hero-content">
          <div className="brand-row">
            <div className="brand-mark">⛳</div>
            <div>
              <p className="eyebrow">Golf Scorer Pro</p>
              <h1>Professional golf scoring for local clubs</h1>
            </div>
          </div>

          <p className="hero-copy">
            Session 2 adds the real scoring screen: player setup, large plus/minus buttons, Stableford points, stroke play, live leaderboard and a full 18-hole scorecard.
          </p>

          <div className="hero-actions">
            <a href="#setup" className="primary-action">Start a round</a>
            <a href="#gps" className="secondary-action">Check GPS</a>
          </div>
        </div>

        <div className="phone-preview" aria-label="App preview">
          <div className="phone-top" />
          <div className="preview-map">
            <span className="preview-hole">Hole 16</span>
            <span className="preview-distance">335 m</span>
          </div>
          <div className="score-row"><span>Kim</span><strong>4</strong><span>2 pts</span></div>
          <div className="score-row"><span>Ben</span><strong>3</strong><span>3 pts</span></div>
          <div className="score-row"><span>David</span><strong>5</strong><span>1 pt</span></div>
        </div>
      </section>

      <section className="summary-strip">
        <div><span>Selected course</span><strong>{selectedCourse.name}</strong></div>
        <div><span>Total par</span><strong>{totalPar(selectedCourse)}</strong></div>
        <div><span>{selectedCourse.tees[tee].label} distance</span><strong>{totalDistance(selectedCourse, tee).toLocaleString()} m</strong></div>
      </section>

      <section className="panel" id="courses">
        <div className="panel-heading">
          <div>
            <p className="eyebrow">Courses</p>
            <h2>Built for Wodonga first, ready for more</h2>
          </div>
          <div className="tee-toggle" aria-label="Tee selector">
            <button className={tee === 'mens' ? 'active' : ''} onClick={() => setTee('mens')}>Men's</button>
            <button className={tee === 'womens' ? 'active' : ''} onClick={() => setTee('womens')}>Women's</button>
          </div>
        </div>

        <div className="course-grid">
          {courses.map((course) => (
            <CourseCard
              key={course.key}
              course={course}
              tee={tee}
              selected={course.key === selectedCourse.key}
              onSelect={() => setSelectedCourseKey(course.key)}
            />
          ))}
        </div>
      </section>

      <div id="setup">
        <PlayerSetup course={selectedCourse} onStart={startRound} />
      </div>

      <HolePreviewGrid course={selectedCourse} tee={tee} />

      <div id="gps">
        <GpsPanel />
      </div>

      <section className="panel next-panel">
        <p className="eyebrow">Next Sessions</p>
        <h2>What comes next</h2>
        <div className="next-grid">
          <div><strong>Session 3</strong><span>GPS distances to front, middle and back for Wodonga holes.</span></div>
          <div><strong>Session 4</strong><span>Hole maps/images and course detail pages.</span></div>
          <div><strong>Session 5</strong><span>Round history, stats, and saved rounds.</span></div>
        </div>
      </section>
    </main>
  )
}
