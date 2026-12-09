import { createContext, useContext, useMemo, useState } from 'react'
import api from '../services/api'

const AuthContext = createContext(null)
const DEMO = import.meta.env.VITE_USE_DEMO_AUTH !== 'false'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('ak_user') || 'null') } catch { return null }
  })

  const login = async ({ email, password, remember }) => {
    let result
    if (DEMO) {
      // Demo-only sign-in. Replace this branch with your backend login endpoint.
      result = { user: { name: email.split('@')[0], email }, token: `demo-token-${Date.now()}` }
    } else {
      const response = await api.post('/auth/login', { email, password })
      result = response.data
    }
    if (!result?.token || !result?.user) throw new Error('Invalid login response from server.')
    const storage = remember ? localStorage : sessionStorage
    storage.setItem('ak_token', result.token)
    storage.setItem('ak_user', JSON.stringify(result.user))
    setUser(result.user)
    return result.user
  }

  const register = async ({ name, email, password }) => {
    if (DEMO) {
      // Demo-only registration. It does not create a server-side account.
      return login({ email, password, remember: true })
    }
    const response = await api.post('/auth/register', { name, email, password })
    const result = response.data
    if (result?.token && result?.user) {
      localStorage.setItem('ak_token', result.token)
      localStorage.setItem('ak_user', JSON.stringify(result.user))
      setUser(result.user)
    }
    return result
  }

  const logout = () => {
    localStorage.removeItem('ak_token'); localStorage.removeItem('ak_user')
    sessionStorage.removeItem('ak_token'); sessionStorage.removeItem('ak_user')
    setUser(null)
  }

  const value = useMemo(() => ({ user, login, register, logout }), [user])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used inside AuthProvider')
  return context
}