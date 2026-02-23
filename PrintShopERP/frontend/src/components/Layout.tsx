import type { ReactNode } from "react"
import {
    LayoutDashboard,
    FileBox,
    Wrench,
    Package,
    Users,
    ScrollText,
    Bell,
    Settings
} from "lucide-react"

import type { ViewType } from "../App";

interface LayoutProps {
    children: ReactNode;
    currentView: ViewType;
    onNavigate: (view: ViewType) => void;
    userRole: string;
    onLogout: () => void;
}

export default function Layout({ children, currentView, onNavigate, userRole, onLogout }: LayoutProps) {

    const navItemClass = (view: ViewType) =>
        `flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-colors ${currentView === view
            ? "bg-[#f59e0b] text-[#111827] font-semibold"
            : "hover:bg-slate-800 text-slate-300"
        }`;

    return (
        <div className="flex h-screen bg-[#f1f5f9] font-sans">
            {/* Sidebar */}
            <aside className="w-64 bg-[#111827] text-slate-300 flex flex-col transition-all duration-300 shrink-0">
                <div className="h-16 flex items-center px-6 border-b border-slate-700/50">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded bg-[#f59e0b] text-[#111827] flex items-center justify-center font-bold text-lg">P</div>
                        <div>
                            <h1 className="font-bold text-white text-sm">PrintShop ERP</h1>
                            <p className="text-[10px] text-slate-400">v1.0 • MVP</p>
                        </div>
                    </div>
                </div>

                <div className="p-4 flex items-center gap-2 text-xs font-semibold text-slate-400">
                    <div className="w-2 h-2 rounded-full bg-[#f59e0b]"></div>
                    Administrator
                </div>

                <nav className="flex-1 px-3 py-2 space-y-1">
                    <button
                        type="button"
                        onClick={() => onNavigate("dashboard")}
                        className={`w-full ${navItemClass("dashboard")}`}
                    >
                        <LayoutDashboard size={18} />
                        Dashboard
                    </button>
                    <button
                        type="button"
                        onClick={() => onNavigate("orders")}
                        className={`w-full ${navItemClass("orders")}`}
                    >
                        <FileBox size={18} />
                        Novi Nalog
                    </button>
                    <button
                        type="button"
                        onClick={() => onNavigate("production")}
                        className={`w-full ${navItemClass("production")}`}
                    >
                        <Wrench size={18} />
                        Produkcija (Stara)
                    </button>
                    <button
                        type="button"
                        onClick={() => onNavigate("material")}
                        className={`w-full ${navItemClass("material")}`}
                    >
                        <Package size={18} />
                        Materijal
                    </button>
                    <button
                        type="button"
                        onClick={() => onNavigate("users")}
                        className={`w-full ${navItemClass("users")}`}
                    >
                        <Users size={18} />
                        Tim i Zaposleni
                    </button>
                    <button
                        type="button"
                        className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-slate-800 transition-colors"
                    >
                        <ScrollText size={18} />
                        Audit Log
                    </button>
                </nav>

                <div className="p-4 text-xs text-slate-500 text-center border-t border-slate-800">
                    PrintShop ERP © 2024
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col overflow-hidden w-full">
                {/* Top Header */}
                <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 shadow-sm z-10 shrink-0">
                    <div>
                        <h2 className="text-xl font-bold text-slate-800">
                            {currentView === "dashboard" && "Dashboard"}
                            {currentView === "orders" && "Novi Nalozi"}
                            {currentView === "production" && "Proizvodnja"}
                            {currentView === "material" && "Zalihe Materijala"}
                            {currentView === "users" && "Tim i Zaposleni"}
                        </h2>
                        <p className="text-xs text-slate-500 font-medium">
                            {currentView === "dashboard" && "Pregled poslovanja u realnom vremenu"}
                            {currentView === "orders" && "Unos i kreiranje radnih naloga"}
                            {currentView === "production" && "Prikaz aktivnih strojeva i radnika"}
                            {currentView === "material" && "Praćenje stanja zaliha"}
                            {currentView === "users" && "Upravljanje korisnicima i nivoima pristupa"}
                        </p>
                    </div>

                    <div className="flex items-center gap-6">
                        <div
                            className={`flex items-center gap-2 px-3 py-1.5 rounded-md border text-sm font-semibold select-none ${userRole === 'Admin' ? 'bg-amber-50 text-amber-900 border-amber-200' :
                                userRole === 'Sales' ? 'bg-emerald-50 text-emerald-900 border-emerald-200' :
                                    'bg-indigo-50 text-indigo-900 border-indigo-200'
                                }`}
                        >
                            <span className={
                                userRole === 'Admin' ? 'text-amber-600' :
                                    userRole === 'Sales' ? 'text-emerald-600' :
                                        'text-indigo-600'
                            }>Uloga:</span>
                            {userRole === 'Admin' && '👑 '}
                            {userRole}
                        </div>
                        <div className="flex items-center gap-4 text-slate-400">
                            <button className="hover:text-slate-600 transition-colors" title="Obavještenja" onClick={() => alert("Nemate novih obavijesti.")}><Bell size={20} /></button>
                            <button className="hover:text-slate-600 transition-colors" title="Postavke" onClick={() => alert("Otvara se prozor postavki...")}><Settings size={20} /></button>
                            <div className="w-px h-6 bg-slate-200 mx-1"></div>
                            <button
                                onClick={onLogout}
                                className="text-sm font-bold text-rose-500 hover:text-rose-700 bg-rose-50 hover:bg-rose-100 px-3 py-1.5 rounded-lg transition-colors border border-rose-100"
                            >
                                Odjavi se
                            </button>
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <div className="flex-1 overflow-auto p-8 relative">
                    {children}
                </div>
            </main>
        </div>
    )
}
