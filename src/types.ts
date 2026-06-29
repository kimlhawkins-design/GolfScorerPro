import type { Course, TeeKey } from './courses/courses'

export type Player = {
  id: string
  name: string
  handicap: number
  tee: TeeKey
}

export type Scores = Record<string, Record<number, number>>

export type RoundState = {
  course: Course
  players: Player[]
  scores: Scores
  scoringMode: 'stableford' | 'stroke'
  activeHole: number
}
