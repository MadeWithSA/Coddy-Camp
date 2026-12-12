import Reveal from './Reveal.jsx'

const IMG = import.meta.env.BASE_URL + 'img/'

export default function CourseCard({ course, onJoin, delay = 0 }) {
  return (
    <Reveal delay={delay}>
      <div className="card course">
        <div className="c-img">
          <img src={IMG + course.img} alt={course.name} loading="lazy" />
          <span className="c-badge">{course.icon}</span>
          <span className="c-age">{course.age}</span>
        </div>
        <div className="c-body">
          <h3>{course.name}</h3>
          <p>{course.desc}</p>
          <div className="tags">
            {course.tags.map((t) => (
              <span className="tag" key={t}>{t}</span>
            ))}
          </div>
          <div className="price">{course.price} so'm / oy</div>
          {onJoin && (
            <button className="btn btn-primary" onClick={() => onJoin(course)}>
              Sinov darsga yozilish
            </button>
          )}
        </div>
      </div>
    </Reveal>
  )
}
