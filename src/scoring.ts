import type { Course, TeeKey } from './courses/courses'
import type { Player, Scores } from './types'

export function strokesReceived(handicap: number, strokeIndex: number) {
  const rounded = Math.max(0, Math.round(handicap))
  const base = Math.floor(rounded / 18)
  const extra = rounded % 18
  return base + (strokeIndex <= extra ? 1 : 0)
}

export function stablefordPoints(strokes: number | undefined, par: number, handicap: number, strokeIndex: number) {
  if (!strokes) return undefined
  const net = strokes - strokesReceived(handicap, strokeIndex)
  return Math.max(0, 2 - (net - par))
}

export function scoreLabel(strokes: number | undefined, par: number) {
  if (!strokes) return '—'
  const diff = strokes - par
  if (diff <= -2) return 'Eagle'
  if (diff === -1) return 'Birdie'
  if (diff === 0) return 'Par'
  if (diff === 1) return 'Bogey'
  if (diff === 2) return 'Double'
  return `+${diff}`
}

export function playerTotal(playerId: string, scores: Scores) {
  const playerScores = scores[playerId] ?? {}
  return Object.values(playerScores).reduce((sum, value) => sum + value, 0)
}

export function holesPlayed(playerId: string, scores: Scores) {
  return Object.keys(scores[playerId] ?? {}).length
}

export function playerToPar(player: Player, course: Course, scores: Scores) {
  const playerScores = scores[player.id] ?? {}
  return Object.entries(playerScores).reduce((sum, [hole, strokes]) => {
    return sum + strokes - course.par[Number(hole) - 1]
  }, 0)
}

export function playerPoints(player: Player, course: Course, scores: Scores) {
  const playerScores = scores[player.id] ?? {}
  return Object.entries(playerScores).reduce((sum, [holeText, strokes]) => {
    const hole = Number(holeText)
    const points = stablefordPoints(
      strokes,
      course.par[hole - 1],
      player.handicap,
      course.tees[player.tee].strokeIndex[hole - 1],
    )
    return sum + (points ?? 0)
  }, 0)
}

export function formatToPar(value: number) {
  if (value === 0) return 'E'
  return value > 0 ? `+${value}` : String(value)
}

export function teeDistance(course: Course, tee: TeeKey, hole: number) {
  return course.tees[tee].distances[hole - 1]
}
