import { useState } from "react"
import type { ChangeEvent, FormEvent } from "react"
import Loader from "@/components/Loader"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useAuth } from "@/lib/auth"
import { VALID_PASSWORD, VALID_USERNAME } from "@/lib/auth-constants"
import { Shield, Star, Sparkles, User, Mail, Lock, Copy, CheckCircle2 } from "lucide-react"

const DEMO_ACCOUNTS = [
  {
    id: 1,
    name: "Luke Skywalker",
    email: "jedi@force.com",
    password: "maytheforce",
    role: "Jedi Master",
    color: "from-blue-500 to-cyan-500",
    borderColor: "border-blue-500",
    bgColor: "from-blue-50 to-cyan-50"
  },
  {
    id: 2,
    name: "Darth Vader",
    email: "sith@empire.com",
    password: "darkside123",
    role: "Sith Lord",
    color: "from-red-500 to-rose-500",
    borderColor: "border-red-500",
    bgColor: "from-red-50 to-rose-50"
  }
]

const Login = () => {
  const { login } = useAuth()
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [errors, setErrors] = useState<{ username?: string; password?: string }>({})
  const [copiedField, setCopiedField] = useState<string | null>(null)

  const validateForm = () => {
    const newErrors: { username?: string; password?: string } = {}
    
    if (!username.trim()) {
      newErrors.username = "Email is required"
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(username)) {
      newErrors.username = "Please enter a valid email address"
    }
    
    if (!password) {
      newErrors.password = "Password is required"
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters"
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    
    if (!validateForm()) {
      return
    }
    
    setSubmitting(true)
    setError(null)
    try {
      await login(username, password)
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unable to sign in"
      setError(message)
    } finally {
      setSubmitting(false)
    }
  }

  const handleCopyCredentials = async (email: string, pass: string, field: string) => {
    await navigator.clipboard.writeText(field === 'email' ? email : pass)
    setCopiedField(field)
    setTimeout(() => setCopiedField(null), 2000)
  }

  const handleUseAccount = (email: string, pass: string) => {
    setUsername(email)
    setPassword(pass)
    setErrors({})
    setError(null)
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900 p-4">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9InN0YXJzIiB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiPjxjaXJjbGUgY3g9IjEiIGN5PSIxIiByPSIxIiBmaWxsPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMykiLz48Y2lyY2xlIGN4PSIzMCIgY3k9IjMwIiByPSIxLjUiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4yKSIvPjxjaXJjbGUgY3g9IjQ1IiBjeT0iMTUiIHI9IjAuNSIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwwLjQpIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI3N0YXJzKSIvPjwvc3ZnPg==')] opacity-40" />
      
      <div className="relative w-full max-w-7xl">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex size-20 items-center justify-center rounded-2xl bg-gradient-to-br from-yellow-400 via-amber-500 to-orange-600 shadow-2xl shadow-amber-500/50 ring-4 ring-yellow-400/30">
            <Shield className="size-10 text-white drop-shadow-lg" />
            <div className="absolute -right-2 -top-2">
              <Star className="size-6 animate-pulse fill-yellow-300 text-yellow-300" />
            </div>
          </div>
          <h1 className="mb-2 text-5xl font-black text-white drop-shadow-lg">Star Wars Characters</h1>
        </div>

        <div className="flex flex-col lg:flex-row gap-6 items-stretch">
          <form onSubmit={handleSubmit} className="w-full lg:w-auto lg:flex-1">
            <Card className="relative overflow-hidden border-4 border-purple-500 bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 shadow-2xl backdrop-blur-sm h-full flex flex-col">
              {submitting && (
                <div className="absolute inset-0 z-10 flex items-center justify-center bg-background/70 backdrop-blur-sm">
                  <Loader label="Signing in..." className="border-none bg-transparent shadow-none" />
                </div>
              )}
              <CardHeader className="pb-4">
                <CardTitle className="text-3xl font-black text-purple-900">Sign In</CardTitle>
                <CardDescription className="text-base font-bold text-purple-700">
                  Enter your credentials to access the archive
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-5 flex-1 flex flex-col justify-center">
                <div className="space-y-2">
                  <Label htmlFor="username" className="text-base font-black text-purple-900">Email Address</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-purple-600" />
                    <Input
                      id="username"
                      type="email"
                      autoComplete="username"
                      value={username}
                      onChange={(event: ChangeEvent<HTMLInputElement>) => {
                        setUsername(event.target.value)
                        if (errors.username) setErrors({ ...errors, username: undefined })
                      }}
                      disabled={submitting}
                      placeholder="your.email@example.com"
                      className={`h-12 border-3 pl-11 text-base font-bold ${errors.username ? 'border-red-500 focus:border-red-600' : 'border-purple-600'}`}
                    />
                  </div>
                  {errors.username && (
                    <p className="text-sm font-bold text-red-600">{errors.username}</p>
                  )}
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="password" className="text-base font-black text-purple-900">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-purple-600" />
                    <Input
                      id="password"
                      type="password"
                      autoComplete="current-password"
                      value={password}
                      onChange={(event: ChangeEvent<HTMLInputElement>) => {
                        setPassword(event.target.value)
                        if (errors.password) setErrors({ ...errors, password: undefined })
                      }}
                      disabled={submitting}
                      placeholder="Enter your password"
                      className={`h-12 border-3 pl-11 text-base font-bold ${errors.password ? 'border-red-500 focus:border-red-600' : 'border-purple-600'}`}
                    />
                  </div>
                  {errors.password && (
                    <p className="text-sm font-bold text-red-600">{errors.password}</p>
                  )}
                </div>

                {error && (
                  <div className="rounded-lg border-3 border-red-500 bg-red-50 px-3 py-2 text-sm font-bold text-red-700 shadow-md">
                    {error}
                  </div>
                )}
              </CardContent>
              <CardFooter className="pt-2 mt-auto">
                <Button 
                  type="submit" 
                  className="w-full h-12 bg-gradient-to-r from-purple-600 to-pink-600 text-base font-black shadow-lg transition-all hover:shadow-xl hover:scale-105" 
                  disabled={submitting}
                >
                  Login
                </Button>
              </CardFooter>
            </Card>
          </form>

          <div className="w-full lg:w-auto lg:flex-1">
            <div className="space-y-0">
              <div className="rounded-t-xl border-4 border-b-0 border-yellow-500 bg-gradient-to-br from-yellow-50 to-amber-50 p-4 shadow-2xl">
                <h3 className="text-2xl font-black text-yellow-900 mb-1">Demo Accounts</h3>
                <p className="text-sm font-bold text-yellow-800">Click any account to auto-fill</p>
              </div>
              
              {DEMO_ACCOUNTS.map((account, index) => (
                <div 
                  key={account.id} 
                  className={`group relative overflow-hidden ${index === DEMO_ACCOUNTS.length - 1 ? 'rounded-b-xl' : 'rounded-none'} border-4 border-t-0 ${account.borderColor} bg-gradient-to-br ${account.bgColor} p-4 shadow-lg cursor-pointer`}
                  onClick={() => handleUseAccount(account.email, account.password)}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br ${account.color} shadow-lg ring-4 ring-white`}>
                      <User className="h-7 w-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-black text-gray-900 leading-tight">{account.name}</h4>
                      <p className="text-xs font-bold text-gray-700">{account.role}</p>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-between rounded-lg border-2 border-gray-800 bg-white/90 px-3 py-2 shadow-sm">
                      <div className="flex items-center gap-2 flex-1 min-w-0">
                        <Mail className="h-4 w-4 text-gray-700 flex-shrink-0" />
                        <span className="text-xs font-bold text-gray-900 truncate">{account.email}</span>
                      </div>
                      <Button
                        type="button"
                        size="sm"
                        variant="ghost"
                        className="ml-1 h-7 w-7 p-0 flex-shrink-0 hover:bg-gray-200"
                        onClick={(e) => {
                          e.stopPropagation()
                          handleCopyCredentials(account.email, account.password, `email-${account.id}`)
                        }}
                      >
                        {copiedField === `email-${account.id}` ? (
                          <CheckCircle2 className="h-4 w-4 text-green-600" />
                        ) : (
                          <Copy className="h-4 w-4 text-gray-700" />
                        )}
                      </Button>
                    </div>
                    <div className="flex items-center justify-between rounded-lg border-2 border-gray-800 bg-white/90 px-3 py-2 shadow-sm">
                      <div className="flex items-center gap-2 flex-1 min-w-0">
                        <Lock className="h-4 w-4 text-gray-700 flex-shrink-0" />
                        <span className="text-xs font-bold text-gray-900 truncate">{account.password}</span>
                      </div>
                      <Button
                        type="button"
                        size="sm"
                        variant="ghost"
                        className="ml-1 h-7 w-7 p-0 flex-shrink-0 hover:bg-gray-200"
                        onClick={(e) => {
                          e.stopPropagation()
                          handleCopyCredentials(account.email, account.password, `password-${account.id}`)
                        }}
                      >
                        {copiedField === `password-${account.id}` ? (
                          <CheckCircle2 className="h-4 w-4 text-green-600" />
                        ) : (
                          <Copy className="h-4 w-4 text-gray-700" />
                        )}
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
