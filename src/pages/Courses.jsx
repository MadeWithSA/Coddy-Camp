import { useOutletContext } from 'react-router-dom'
import CourseCard from '../components/CourseCard.jsx'
import { COURSES } from '../data.js'

export default function Courses() {
  const { openTrial } = useOutletContext()

  return (
    <>
      <div className="page-head">
        <div className="container">
          <h1>Kurslar</h1>
          <p>Yoshingiz va qiziqishingizga mos yo'nalishni tanlang</p>
        </div>
      </div>
      <section>
        <div className="container">
          <div className="cards">
            {COURSES.map((c, i) => (
              <CourseCard key={c.name} course={c} delay={(i % 4) * 90} onJoin={openTrial} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
