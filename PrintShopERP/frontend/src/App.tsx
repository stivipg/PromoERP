import { useState } from "react"
import Layout from "./components/Layout"
import Dashboard from "./pages/Dashboard"
import OrderForm from "./pages/OrderForm"
import UsersPage from "./pages/UsersPage"
import LoginPage from "./pages/LoginPage"

export type ViewType = "dashboard" | "orders" | "production" | "material" | "users";

export default function App() {
  const [currentView, setCurrentView] = useState<ViewType>("dashboard")
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [userRole, setUserRole] = useState("Admin")
  const [token, setToken] = useState<string | null>(null)

  const handleLogin = (role: string, jwtToken: string) => {
    setUserRole(role)
    setToken(jwtToken)
    setIsAuthenticated(true)
    setCurrentView(role === "Production" ? "production" : "dashboard")
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    setToken(null)
    setCurrentView("dashboard")
  }

  const renderContent = () => {
    switch (currentView) {
      case "dashboard":
        return <Dashboard />
      case "orders":
        return <OrderForm />
      case "users":
        return <UsersPage token={token!} />
      case "production":
        return (
          <div className="flex flex-col items-center justify-center h-[60vh] text-center space-y-4 animate-in fade-in zoom-in duration-500">
            <div className="w-20 h-20 bg-indigo-100 text-indigo-500 rounded-full flex items-center justify-center shadow-inner">
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" /></svg>
            </div>
            <h2 className="text-2xl font-bold text-slate-800">Radni Nalozi u Proizvodnji</h2>
            <p className="text-slate-500 max-w-md">Ovaj modul je predviđen za radnike u proizvodnji (tableti/telefoni). Ovdje mijenjaju statuse i prijavljuju materijal.</p>
          </div>
        )
      case "material":
        return (
          <div className="flex flex-col items-center justify-center h-[60vh] text-center space-y-4 animate-in fade-in zoom-in duration-500">
            <div className="w-20 h-20 bg-emerald-100 text-emerald-500 rounded-full flex items-center justify-center shadow-inner">
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m7.5 4.27 9 5.15" /><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" /><path d="m3.3 7 8.7 5 8.7-5" /><path d="M12 22V12" /></svg>
            </div>
            <h2 className="text-2xl font-bold text-slate-800">Stanje Zaliha</h2>
            <p className="text-slate-500 max-w-md">Puni interfejs za dodavanje i inventuru sirovina (Papir, Boja, Folije) i istorijat potrošnje.</p>
          </div>
        )
      default:
        return <Dashboard />
    }
  }

  if (!isAuthenticated) {
    return <LoginPage onLogin={handleLogin} />
  }

  return (
    <Layout currentView={currentView} onNavigate={(view) => setCurrentView(view)} userRole={userRole} onLogout={handleLogout}>
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 w-full">
        {renderContent()}
      </div>
    </Layout>
  )
}
