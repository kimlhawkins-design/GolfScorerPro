import { useState } from 'react'
import type { Course, TeeKey } from '../courses/courses'
import type { Player } from '../types'

const starterNames = ['Kim', 'Ben', 'David', '']

export function PlayerSetup({ course, onStart }: { course: Course; onStart: (players: Player[], mode: 'stableford' | 'stroke') => void }) {
  const [names, setNames] = useState(starterNames)
  const [handicaps, setHandicaps] = useState(['18', '14', '18', ''])
  const [tees, setTees] = useState<TeeKey[]>(['womens', 'mens', 'mens', 'mens'])
  const [mode, setMode] = useState<'stableford' | 'stroke'>('stableford')

  const validCount = names.filter((name) => name.trim()).length

  function updateArray<T>(items: T[], index: number, value: T, setItems: (next: T[]) => void) {
    const next = [...items]
    next[index] = value
    setItems(next)
  }

  function startRound() {
    const players = names
      .map((name, index) => ({
        id: `p${index + 1}`,
        name: name.trim(),
        handicap: Math.max(0, Number(handicaps[index] || 0)),
        tee: tees[index],
      }))
      .filter((player) => player.name)

    if (players.length < 1) return
    onStart(players, mode)
  }

  return (
    <section className="panel setup-panel">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">Session 2</p>
          <h2>Start a real scoring round</h2>
        </div>
        <span className="muted-small">{course.name}</span>
      </div>

      <div className="mode-toggle">
        <button className={mode === 'stableford' ? 'active' : ''} onClick={() => setMode('stableford')}>Stableford</button>
        <button className={mode === 'stroke' ? 'active' : ''} onClick={() => setMode('stroke')}>Stroke play</button>
      </div>

      <div className="player-setup-grid">
        {names.map((name, index) => (
          <div className="player-setup-card" key={index}>
            <label>
              <span>Player {index + 1}</span>
              <input value={name} onChange={(event) => updateArray(names, index, event.target.value, setNames)} placeholder={index === 0 ? 'Your name' : 'Optional'} />
            </label>
            <div className="setup-row">
              <label>
                <span>Hcp</span>
                <input inputMode="decimal" value={handicaps[index]} onChange={(event) => updateArray(handicaps, index, event.target.value, setHandicaps)} placeholder="0" />
              </label>
              <label>
                <span>Tee</span>
                <select value={tees[index]} onChange={(event) => updateArray(tees, index, event.target.value as TeeKey, setTees)}>
                  <option value="mens">Men's</option>
                  <option value="womens">Women's</option>
                </select>
              </label>
            </div>
          </div>
        ))}
      </div>

      <button className="primary-action wide-action" onClick={startRound} disabled={validCount === 0}>
        Start scoring
      </button>
    </section>
  )
}
