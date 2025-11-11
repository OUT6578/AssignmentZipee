import { createContext, useContext } from "react"

type AuthContextValue = {
  login: (username: string, password: string) => Promise<void>
  logout: () => void
  refresh: () => Promise<void>
  isAuthenticated: boolean
  isRefreshing: boolean
  user: { username: string } | null
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider")
  }
  return context
}

export type { AuthContextValue }
