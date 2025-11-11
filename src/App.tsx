import "./App.css"
import { AuthProvider, useAuth } from "./lib/auth"
import CharactersPage from "./pages/CharacterCard"
import Login from "./pages/Login"

function AppContent() {
  const { isAuthenticated } = useAuth()
  
  if (!isAuthenticated) {
    return <Login />
  }
  
  return <CharactersPage />
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  )
}

export default App
