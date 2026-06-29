export type TeeKey = 'mens' | 'womens'

export type TeeSet = {
  label: string
  distances: number[]
  strokeIndex: number[]
}

export type Course = {
  key: string
  name: string
  town: string
  par: number[]
  hero: string
  status: 'ready' | 'coming-soon'
  tees: Record<TeeKey, TeeSet>
}

export const courses: Course[] = [
  {
    key: 'wodonga',
    name: 'Wodonga Golf Club',
    town: 'Wodonga, VIC',
    hero: 'Wodonga first • GPS ready • 18 hole scorecard',
    status: 'ready',
    par: [4, 4, 4, 5, 4, 3, 5, 3, 4, 5, 3, 4, 4, 4, 4, 3, 4, 5],
    tees: {
      mens: {
        label: "Men's",
        distances: [385, 355, 347, 438, 393, 195, 472, 159, 286, 443, 172, 327, 394, 346, 360, 152, 342, 535],
        strokeIndex: [3, 7, 13, 17, 5, 11, 15, 9, 1, 18, 12, 8, 2, 10, 6, 16, 14, 4],
      },
      womens: {
        label: "Women's",
        distances: [326, 297, 298, 430, 305, 165, 410, 151, 281, 397, 160, 308, 327, 261, 300, 105, 299, 455],
        strokeIndex: [3, 7, 13, 17, 5, 11, 15, 9, 1, 18, 12, 8, 2, 10, 6, 16, 14, 4],
      },
    },
  },
  {
    key: 'albury-commercial',
    name: 'Albury Commercial Golf Club',
    town: 'Albury, NSW',
    hero: 'Course shell ready for real scorecard data',
    status: 'coming-soon',
    par: [4, 5, 4, 3, 4, 4, 3, 5, 4, 4, 4, 3, 5, 4, 4, 3, 4, 5],
    tees: placeholderTees(),
  },
  {
    key: 'howlong',
    name: 'Howlong Golf Resort',
    town: 'Howlong, NSW',
    hero: 'Course shell ready for real scorecard data',
    status: 'coming-soon',
    par: [4, 4, 5, 3, 4, 4, 4, 3, 5, 5, 4, 3, 4, 4, 4, 3, 5, 4],
    tees: placeholderTees(),
  },
  {
    key: 'thurgoona',
    name: 'Thurgoona Country Club Resort',
    town: 'Thurgoona, NSW',
    hero: 'Course shell ready for real scorecard data',
    status: 'coming-soon',
    par: [4, 4, 5, 3, 4, 4, 4, 3, 5, 4, 4, 3, 5, 4, 4, 3, 4, 5],
    tees: placeholderTees(),
  },
]

function placeholderTees(): Record<TeeKey, TeeSet> {
  return {
    mens: {
      label: "Men's",
      distances: [360, 350, 470, 160, 375, 345, 365, 165, 480, 475, 355, 155, 370, 340, 360, 170, 465, 350],
      strokeIndex: [7, 11, 1, 17, 5, 9, 13, 15, 3, 4, 8, 18, 6, 10, 12, 16, 2, 14],
    },
    womens: {
      label: "Women's",
      distances: [315, 305, 415, 130, 330, 300, 320, 130, 420, 420, 310, 125, 325, 300, 315, 135, 410, 305],
      strokeIndex: [5, 9, 3, 17, 7, 11, 13, 15, 1, 4, 8, 18, 6, 10, 12, 16, 2, 14],
    },
  }
}

export function totalPar(course: Course) {
  return course.par.reduce((total, holePar) => total + holePar, 0)
}

export function totalDistance(course: Course, tee: TeeKey) {
  return course.tees[tee].distances.reduce((total, metres) => total + metres, 0)
}
