import { LogOut, Shield, Sparkles, Star } from "lucide-react"
import { Button } from "../components/ui/button"
import { useAuth } from "../lib/auth"
import { cn } from ".././lib/utils"

const avatarColors = [
  "bg-gradient-to-br from-blue-500 to-blue-600",
  "bg-gradient-to-br from-emerald-500 to-emerald-600",
  "bg-gradient-to-br from-amber-500 to-amber-600",
  "bg-gradient-to-br from-rose-500 to-rose-600",
  "bg-gradient-to-br from-indigo-500 to-indigo-600",
]

const SiteHeader = () => {
  const { user, logout, isRefreshing } = useAuth()
  const username = user?.username ?? ""
  const initials = username ? username.slice(0, 2).toUpperCase() : "SW"
  const color = avatarColors[(username.charCodeAt(0) || 0) % avatarColors.length]

  return (
    <header className="sticky top-0 z-50 border-b border-border/40 bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 shadow-lg backdrop-blur-xl">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDMpIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30" />
      <div className="relative flex h-20 items-center justify-between px-6 lg:px-8">
        <div className="flex items-center gap-4">
          <div className="relative flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-yellow-400 via-amber-500 to-orange-600 shadow-lg shadow-amber-500/50 ring-2 ring-yellow-400/30">
            <Shield className="size-6 text-white drop-shadow-lg" />
            <div className="absolute -right-1 -top-1">
              <Star className="size-4 animate-pulse fill-yellow-300 text-yellow-300" />
            </div>
          </div>
          <div>
            <p className="text-2xl font-black tracking-tight text-white drop-shadow-md">
              Star Wars Characters
            </p>
          </div>
        </div>
        <div className="flex items-center gap-5">
          <div className="hidden text-right sm:block">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-200/80">Authenticated as</p>
            <p className="text-sm font-bold text-white">{username}</p>
            {isRefreshing && <p className="text-xs text-blue-300/70">Refreshing session...</p>}
          </div>
          <div className={cn("flex size-11 items-center justify-center rounded-full text-sm font-bold text-white shadow-lg ring-2 ring-white/20", color)}>
            {initials}
          </div>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Log out"
            onClick={() => logout()}
            className="size-11 rounded-full bg-white/10 text-white transition-all hover:bg-red-500/90 hover:text-white hover:shadow-lg hover:shadow-red-500/30"
          >
            <LogOut className="size-5" />
          </Button>
        </div>
      </div>
    </header>
  )
}

export default SiteHeader
