import React, { createContext, useContext, useMemo, useState } from 'react'

type Role = 'student' | 'admin'
type User = { id: string; name: string; role: Role } | null

type Ctx = {
  user: User
  login: (role: Role) => void
  logout: () => void
}

const AuthContext = createContext<Ctx | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User>(null)

  const login = (role: Role) => setUser({ id: 'demo', name: 'Demo User', role })
  const logout = () => setUser(null)

  const value = useMemo(() => ({ user, login, logout }), [user])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
