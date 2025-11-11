import { cn } from "@/lib/utils"
import { Star } from "lucide-react"

type LoaderProps = {
  label?: string
  className?: string
}

const Loader = ({ label = "Loading...", className }: LoaderProps) => {
  return (
    <div className={cn("flex flex-col items-center justify-center gap-6", className)}>
      <div className="relative flex items-center justify-center">
        <Star className="absolute h-8 w-8 animate-ping fill-yellow-400 text-yellow-400 opacity-30" style={{ animationDelay: '0ms' }} />
        <Star className="absolute h-10 w-10 animate-ping fill-yellow-500 text-yellow-500 opacity-40" style={{ animationDelay: '200ms' }} />
        <Star className="absolute h-12 w-12 animate-ping fill-yellow-300 text-yellow-300 opacity-20" style={{ animationDelay: '400ms' }} />
        
        <Star className="absolute left-[-40px] top-[-20px] h-6 w-6 animate-pulse fill-yellow-400 text-yellow-400" style={{ animationDelay: '100ms' }} />
        <Star className="absolute right-[-40px] top-[-20px] h-5 w-5 animate-pulse fill-yellow-500 text-yellow-500" style={{ animationDelay: '300ms' }} />
        <Star className="absolute left-[-35px] bottom-[-15px] h-7 w-7 animate-pulse fill-yellow-300 text-yellow-300" style={{ animationDelay: '500ms' }} />
        <Star className="absolute right-[-35px] bottom-[-15px] h-6 w-6 animate-pulse fill-yellow-400 text-yellow-400" style={{ animationDelay: '200ms' }} />
        <Star className="absolute left-[0px] top-[-45px] h-5 w-5 animate-pulse fill-yellow-500 text-yellow-500" style={{ animationDelay: '400ms' }} />
        <Star className="absolute right-[0px] bottom-[-40px] h-5 w-5 animate-pulse fill-yellow-300 text-yellow-300" style={{ animationDelay: '600ms' }} />
        
        <Star className="relative h-16 w-16 animate-spin fill-yellow-400 text-yellow-400" style={{ animationDuration: '3s' }} />
      </div>
      
      <p className="text-2xl font-black text-transparent bg-gradient-to-r from-yellow-400 via-amber-500 to-yellow-500 bg-clip-text animate-pulse">
        {label}
      </p>
    </div>
  )
}

export default Loader
