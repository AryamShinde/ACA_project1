import { Link } from 'react-router-dom'
import { useAuth } from '../../auth/AuthContext'

export default function AdminDashboard() {
  const { logout } = useAuth()
  return (
    <div>
      <h2>Admin Dashboard</h2>
      <nav className="row">
        <Link to="/admin/review">Review Submissions</Link>
        <button onClick={logout}>Logout</button>
      </nav>
      <section className="card">
        <p>Monitor compliance across all students. Missing or late items will appear here.</p>
      </section>
    </div>
  )
}
