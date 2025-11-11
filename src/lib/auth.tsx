import { useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { VALID_PASSWORD, VALID_USERNAME, VALID_ACCOUNTS } from "./auth-constants"
import { AuthContext } from "./auth-context"

type AuthState = {
  token: string | null
  refreshToken: string | null
  expiresAt: number | null
  user: { username: string } | null
}

const STORAGE_KEY = "sw.session"
const SESSION_DURATION = 5 * 60 * 1000
const REFRESH_LEEWAY = 30 * 1000

const defaultState: AuthState = {
  token: null,
  refreshToken: null,
  expiresAt: null,
  user: null,
}

const generateId = () => {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID()
  }
  return Math.random().toString(36).slice(2)
}

const persistState = (value: AuthState | null) => {
  if (typeof window === "undefined") return
  if (!value || !value.token) {
    window.localStorage.removeItem(STORAGE_KEY)
    return
  }
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
}

const readState = (): AuthState => {
  if (typeof window === "undefined") return defaultState
  const raw = window.localStorage.getItem(STORAGE_KEY)
  if (!raw) return defaultState
  try {
    const parsed = JSON.parse(raw) as AuthState
    if (!parsed.expiresAt || parsed.expiresAt <= Date.now()) {
      window.localStorage.removeItem(STORAGE_KEY)
      return defaultState
    }
    return parsed
  } catch {
    window.localStorage.removeItem(STORAGE_KEY)
    return defaultState
  }
}

const createSession = (username: string): AuthState => ({
  token: `token-${generateId()}`,
  refreshToken: `refresh-${generateId()}`,
  expiresAt: Date.now() + SESSION_DURATION,
  user: { username },
})

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [state, setState] = useState<AuthState>(() => readState())
  const [isRefreshing, setIsRefreshing] = useState(false)
  const refreshTimeoutRef = useRef<number | null>(null)
  const refreshingRef = useRef(false)

  const clearRefreshTimeout = useCallback(() => {
    if (refreshTimeoutRef.current !== null) {
      window.clearTimeout(refreshTimeoutRef.current)
      refreshTimeoutRef.current = null
    }
  }, [])

  const refresh = useCallback(async () => {
    if (refreshingRef.current) return
    refreshingRef.current = true
    setIsRefreshing(true)
    await new Promise((resolve) => setTimeout(resolve, 300))
    setState((prev) => {
      if (!prev.refreshToken || !prev.user) {
        persistState(null)
        return defaultState
      }
      const updated: AuthState = {
        token: `token-${generateId()}`,
        refreshToken: prev.refreshToken,
        expiresAt: Date.now() + SESSION_DURATION,
        user: prev.user,
      }
      persistState(updated)
      return updated
    })
    refreshingRef.current = false
    setIsRefreshing(false)
  }, [])

  useEffect(() => {
    clearRefreshTimeout()
    if (!state.expiresAt || !state.token) return
    const delay = Math.max(state.expiresAt - Date.now() - REFRESH_LEEWAY, 0)
    const timeout = window.setTimeout(() => {
      void refresh()
    }, delay)
    refreshTimeoutRef.current = timeout
    return () => {
      window.clearTimeout(timeout)
      refreshTimeoutRef.current = null
    }
  }, [state.expiresAt, state.token, refresh, clearRefreshTimeout])

  useEffect(() => {
    return () => {
      clearRefreshTimeout()
    }
  }, [clearRefreshTimeout])

  const login = useCallback(async (username: string, password: string) => {
    await new Promise((resolve) => setTimeout(resolve, 600))
    const isValid = VALID_ACCOUNTS.some(
      account => account.email === username.trim() && account.password === password
    )
    if (!isValid) {
      throw new Error("Invalid credentials")
    }
    const session = createSession(username.trim())
    persistState(session)
    setState(session)
  }, [])

  const logout = useCallback(() => {
    clearRefreshTimeout()
    persistState(null)
    setState(defaultState)
  }, [clearRefreshTimeout])

  const value = useMemo(
    () => ({
      login,
      logout,
      refresh,
      isAuthenticated: Boolean(state.token),
      isRefreshing,
      user: state.user,
    }),
    [login, logout, refresh, state.token, state.user, isRefreshing]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider")
  }
  return context
}
