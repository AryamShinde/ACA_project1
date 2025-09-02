import { useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'

export default function LoginPage() {
  const navigate = useNavigate()
  const { login } = useAuth()

  return (
    <div className="card">
      <h1>ACA Compliance Portal</h1>
      <p>Choose a role to enter the demo. Replace with real auth later.</p>
      <div className="row">
        <button onClick={() => { login('student'); navigate('/') }}>Login as Student</button>
        <button onClick={() => { login('admin'); navigate('/admin') }}>Login as Admin</button>
      </div>
    </div>
  )
}
