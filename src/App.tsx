import { Routes, Route, Navigate } from 'react-router-dom'
import LoginPage from './pages/LoginPage'
import StudentDashboard from './pages/student/StudentDashboard'
import WeeklyReport from './pages/student/WeeklyReport'
import Uploads from './pages/student/Uploads'
import Reflections from './pages/student/Reflections'
import AdminDashboard from './pages/admin/AdminDashboard'
import ReviewSubmissions from './pages/admin/ReviewSubmissions'
import { AuthProvider, useAuth } from './auth/AuthContext'

function ProtectedRoute({ children, role }: { children: JSX.Element; role?: 'student' | 'admin' }) {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  if (role && user.role !== role) return <Navigate to="/" replace />
  return children
}

export default function App() {
  return (
    <AuthProvider>
      <div className="container">
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/"
            element={
              <ProtectedRoute role="student">
                <StudentDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/student/weekly-report"
            element={
              <ProtectedRoute role="student">
                <WeeklyReport />
              </ProtectedRoute>
            }
          />
          <Route
            path="/student/uploads"
            element={
              <ProtectedRoute role="student">
                <Uploads />
              </ProtectedRoute>
            }
          />
          <Route
            path="/student/reflections"
            element={
              <ProtectedRoute role="student">
                <Reflections />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin"
            element={
              <ProtectedRoute role="admin">
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/review"
            element={
              <ProtectedRoute role="admin">
                <ReviewSubmissions />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </AuthProvider>
  )
}
