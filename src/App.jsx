import { Routes, Route, Navigate } from 'react-router-dom'
import SiteLayout from './components/SiteLayout.jsx'
import Home from './pages/Home.jsx'
import Courses from './pages/Courses.jsx'
import Coinshop from './pages/Coinshop.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import Login from './admin/Login.jsx'
import AdminLayout from './admin/AdminLayout.jsx'
import Dashboard from './admin/Dashboard.jsx'
import DataPage from './admin/DataPage.jsx'
import { ADMIN_COURSES, ADMIN_GROUPS, ADMIN_STUDENTS, ADMIN_PAYMENTS } from './data.js'

export default function App() {
  return (
    <Routes>
      {/* Landing page */}
      <Route element={<SiteLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/coinshop" element={<Coinshop />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Route>

      {/* Admin panel */}
      <Route path="/admin/login" element={<Login />} />
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="courses" element={<DataPage title="Kurslar ro'yxati" data={ADMIN_COURSES} />} />
        <Route path="groups" element={<DataPage title="Guruhlar ro'yxati" data={ADMIN_GROUPS} />} />
        <Route path="students" element={<DataPage title="O'quvchilar ro'yxati" data={ADMIN_STUDENTS} />} />
        <Route path="payments" element={<DataPage title="To'lovlar" data={ADMIN_PAYMENTS} />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
