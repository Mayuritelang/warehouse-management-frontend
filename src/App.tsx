
import { useState } from 'react'

import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import { loginUser } from './services/api'
import type { User } from './types/warehouse'

function App() {
  const [user, setUser] = useState<User | null>(null)
  const [accessToken, setAccessToken] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleLogin = async (username: string, password: string) => {
    try {
      setLoading(true)
      setError('')

      const result = await loginUser(username, password)

      localStorage.setItem('accessToken', result.access)
      localStorage.setItem('refreshToken', result.refresh)

      setAccessToken(result.access)
      setUser(result.user)
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Something went wrong. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('accessToken')
    localStorage.removeItem('refreshToken')

    setUser(null)
    setAccessToken('')
    setError('')
  }

  if (user && accessToken) {
    return (
      <Dashboard
        user={user}
        accessToken={accessToken}
        onLogout={handleLogout}
      />
    )
  }

  return (
    <Login
      onLogin={handleLogin}
      loading={loading}
      error={error}
    />
  )
}

export default App
