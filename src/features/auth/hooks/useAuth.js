import { useContext } from 'react'
import { AuthContext } from '../../../app/providers/AuthContext.js'

function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth harus digunakan di dalam AuthProvider.')
  return context
}

export { useAuth }
