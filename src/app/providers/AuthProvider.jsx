import { useCallback, useEffect, useMemo, useState } from 'react'
import { AuthContext } from './AuthContext.js'
import { getSupabaseClient } from '../../lib/supabase/client.js'
import { loadIdentity, signIn as signInWithPassword, signOut as signOutUser } from '../../features/auth/services/auth.service.js'

const emptyIdentity = { user: null, session: null, profile: null, memberships: [] }

function AuthProvider({ children }) {
  const [identity, setIdentity] = useState(emptyIdentity)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let mounted = true
    let sequence = 0
    const supabase = getSupabaseClient()

    async function applySession(session, requestId) {
      if (!mounted || requestId !== sequence) return
      if (!session?.user) {
        setIdentity(emptyIdentity)
        setError(null)
        setIsLoading(false)
        return
      }
      setIsLoading(true)
      try {
        const details = await loadIdentity(session.user)
        if (mounted && requestId === sequence) {
          setIdentity({ ...details, user: session.user, session })
          setError(null)
        }
      } catch (cause) {
        if (mounted && requestId === sequence) {
          setIdentity({ ...emptyIdentity, user: session.user, session })
          setError(cause)
        }
      } finally {
        if (mounted && requestId === sequence) setIsLoading(false)
      }
    }

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      const requestId = ++sequence
      setIsLoading(true)
      globalThis.setTimeout(() => { void applySession(session, requestId) }, 0)
    })
    void supabase.auth.getSession().then(({ data, error: sessionError }) => {
      if (sessionError) throw sessionError
      const requestId = ++sequence
      void applySession(data.session, requestId)
    }).catch((cause) => {
      if (mounted) {
        setIdentity(emptyIdentity)
        setError(cause)
        setIsLoading(false)
      }
    })
    return () => {
      mounted = false
      listener.subscription.unsubscribe()
    }
  }, [])

  const signIn = useCallback(async (email, password) => {
    const result = await signInWithPassword(email, password)
    const details = await loadIdentity(result.user)
    setIdentity({ ...details, user: result.user, session: result.session })
    setError(null)
    return result
  }, [])
  const signOut = useCallback(async () => {
    await signOutUser()
    setIdentity(emptyIdentity)
  }, [])
  const refreshProfile = useCallback(async () => {
    const { data, error: sessionError } = await getSupabaseClient().auth.getSession()
    if (sessionError) throw sessionError
    if (!data.session?.user) {
      setIdentity(emptyIdentity)
      return
    }
    const details = await loadIdentity(data.session.user)
    setIdentity({ ...details, user: data.session.user, session: data.session })
    setError(null)
  }, [])
  const value = useMemo(() => ({
    ...identity,
    isAuthenticated: Boolean(identity.user),
    isLoading,
    error,
    signIn,
    signOut,
    refreshProfile,
  }), [identity, isLoading, error, signIn, signOut, refreshProfile])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export { AuthProvider }
