import { Course, TeeKey } from '../courses/courses'

type Props = {
  course: Course
  tee: TeeKey
}

export function HolePreviewGrid({ course, tee }: Props) {
  const teeSet = course.tees[tee]

  return (
    <section className="panel">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">Wodonga First</p>
          <h2>18 hole scorecard preview</h2>
        </div>
        <span className="muted-small">{teeSet.label}</span>
      </div>

      <div className="hole-grid">
        {course.par.map((par, index) => {
          const hole = index + 1
          return (
            <article className="hole-card" key={hole}>
              <div className="hole-map-fake">
                <span className="tee-dot" />
                <span className="fairway-line" />
                <span className="green-dot" />
              </div>
              <div className="hole-card-footer">
                <strong>{hole}</strong>
                <span>Par {par}</span>
                <span>{teeSet.distances[index]} m</span>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
