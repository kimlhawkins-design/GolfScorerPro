import { Course, TeeKey, totalDistance, totalPar } from '../courses/courses'

type Props = {
  course: Course
  selected: boolean
  tee: TeeKey
  onSelect: () => void
}

export function CourseCard({ course, selected, tee, onSelect }: Props) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`course-card ${selected ? 'course-card-selected' : ''}`}
    >
      <div>
        <div className="course-status-row">
          <span className="pill">{course.status === 'ready' ? 'Ready' : 'Coming soon'}</span>
          <span className="muted-small">Par {totalPar(course)}</span>
        </div>
        <h3>{course.name}</h3>
        <p>{course.town}</p>
        <p className="course-hero">{course.hero}</p>
      </div>
      <div className="course-stats">
        <span>{totalDistance(course, tee).toLocaleString()} m</span>
        <span>18 holes</span>
      </div>
    </button>
  )
}
