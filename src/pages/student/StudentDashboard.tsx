import { Link } from 'react-router-dom'
import { useAuth } from '../../auth/AuthContext'

export default function StudentDashboard() {
  const { logout } = useAuth()
  return (
    <div>
      <h2>Student Dashboard</h2>
      <nav className="row">
        <Link to="/student/weekly-report">Weekly Report</Link>
        <Link to="/student/uploads">Uploads</Link>
        <Link to="/student/reflections">Reflections</Link>
        <button onClick={logout}>Logout</button>
      </nav>
      <section className="card">
        <p>Welcome! Submit your weekly reports and track milestones here.</p>
      </section>
    </div>
  )
}
