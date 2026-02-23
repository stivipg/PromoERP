import { useState } from "react"
import { Badge } from "../components/ui/badge"
import { Button } from "../components/ui/button"
import { Input } from "../components/ui/input"
import { Label } from "../components/ui/label"
import { Layers, Loader2, LogIn, Mail, Lock } from "lucide-react"
import { authAPI } from "../lib/api"

interface LoginPageProps {
    onLogin: (role: string, token: string) => void;
}

export default function LoginPage({ onLogin }: LoginPageProps) {
    const [loading, setLoading] = useState(false)
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault()
        setError("")
        setLoading(true)

        try {
            const data = await authAPI.login(email, password)
            onLogin(data.user.role, data.access_token)
        } catch (err: any) {
            setError(err.message || "Neuspješna prijava. Provjerite podatke.")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center p-4 bg-[#f8fafc] bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.2),rgba(255,255,255,0))]">
            <div className="w-full max-w-5xl grid lg:grid-cols-2 bg-white rounded-[2.5rem] shadow-2xl shadow-indigo-900/10 overflow-hidden ring-1 ring-slate-900/5 min-h-[600px] animate-in fade-in zoom-in-95 duration-700">

                {/* Left Side - Brand & Info */}
                <div className="bg-[#111827] relative flex flex-col justify-between p-12 text-white overflow-hidden hidden lg:flex">
                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-purple-600/20 z-0"></div>
                    <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

                    <div className="relative z-10">
                        <div className="flex items-center gap-3 mb-10">
                            <div className="w-12 h-12 rounded-xl bg-[#f59e0b] text-[#111827] flex items-center justify-center shadow-lg shadow-amber-500/20">
                                <Layers strokeWidth={2.5} size={24} />
                            </div>
                            <div className="font-extrabold text-2xl tracking-tight">
                                PrintShop <span className="text-[#f59e0b]">Pro</span>
                            </div>
                        </div>
                        <h1 className="text-4xl font-black leading-tight mb-6">Napredni ERP sistem za vašu štampariju.</h1>
                        <p className="text-slate-300 text-lg">Centralizujte svoje poslovanje. Pratite naloge, zalihe i radnike u realnom vremenu uz moderan interfejs.</p>
                    </div>

                    <div className="relative z-10 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 mt-12">
                        <div className="flex -space-x-3 mb-4">
                            <div className="w-10 h-10 rounded-full border-2 border-[#111827] bg-indigo-500"></div>
                            <div className="w-10 h-10 rounded-full border-2 border-[#111827] bg-emerald-500"></div>
                            <div className="w-10 h-10 rounded-full border-2 border-[#111827] bg-amber-500"></div>
                            <div className="w-10 h-10 rounded-full border-2 border-[#111827] bg-slate-700 flex items-center justify-center text-xs font-bold w-10 h-10">+Svi</div>
                        </div>
                        <p className="text-sm font-medium text-slate-300">Pristup zasnovan na ulogama. Svi vide samo ono što im je dodijeljeno.</p>
                    </div>
                </div>

                {/* Right Side - Login Form */}
                <div className="p-8 sm:p-12 flex flex-col justify-center">
                    <div className="max-w-md w-full mx-auto">

                        <div className="lg:hidden flex items-center gap-3 mb-10 justify-center">
                            <div className="w-10 h-10 rounded-xl bg-[#f59e0b] text-[#111827] flex items-center justify-center shadow-md">
                                <Layers strokeWidth={2.5} size={20} />
                            </div>
                            <div className="font-extrabold text-2xl tracking-tight text-slate-800">
                                PrintShop <span className="text-[#f59e0b]">Pro</span>
                            </div>
                        </div>

                        <div className="text-center mb-10">
                            <h2 className="text-3xl font-extrabold text-slate-800 tracking-tight">Dobrodošli nazad</h2>
                            <p className="text-slate-500 mt-2 font-medium">Prijavite se na vaš korisnički nalog</p>
                        </div>

                        <form onSubmit={handleLogin} className="space-y-6">
                            {error && (
                                <div className="p-4 bg-rose-50 border border-rose-100 text-rose-600 font-semibold text-sm rounded-xl text-center flex items-center justify-center gap-2 animate-in slide-in-from-top-2">
                                    {error}
                                </div>
                            )}

                            <div className="space-y-2">
                                <Label htmlFor="email" className="text-sm font-semibold text-slate-700 ml-1">Email Adresa</Label>
                                <div className="relative">
                                    <Mail className="absolute left-3.5 top-3.5 h-5 w-5 text-slate-400" />
                                    <Input
                                        id="email"
                                        type="email"
                                        placeholder="ime@printshop.local"
                                        className="pl-11 h-12 rounded-xl bg-slate-50 border-slate-200 focus-visible:ring-indigo-500 text-slate-800 font-medium"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <div className="flex justify-between items-center ml-1">
                                    <Label htmlFor="password" className="text-sm font-semibold text-slate-700">Lozinka</Label>
                                    <a href="#" className="text-sm font-semibold text-indigo-600 hover:text-indigo-800">Zaboravili ste?</a>
                                </div>
                                <div className="relative">
                                    <Lock className="absolute left-3.5 top-3.5 h-5 w-5 text-slate-400" />
                                    <Input
                                        id="password"
                                        type="password"
                                        placeholder="••••••••"
                                        className="pl-11 h-12 rounded-xl bg-slate-50 border-slate-200 focus-visible:ring-indigo-500 text-slate-800 font-medium"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="pt-4">
                                <Button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full h-12 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-lg shadow-lg shadow-indigo-500/30 transition-all hover:-translate-y-0.5"
                                >
                                    {loading ? (
                                        <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Prijava...</>
                                    ) : (
                                        <><LogIn className="mr-2 h-5 w-5" /> Prijavi Se</>
                                    )}
                                </Button>
                            </div>

                            <div className="mt-8 text-center bg-slate-50 rounded-xl p-4 border border-slate-100">
                                <p className="text-xs text-slate-500 font-medium font-mono">Demo Credentials (upišite u email):</p>
                                <div className="flex justify-center flex-wrap gap-2 mt-2">
                                    <Badge variant="outline" className="bg-white">admin@...</Badge>
                                    <Badge variant="outline" className="bg-white">prodaja@...</Badge>
                                    <Badge variant="outline" className="bg-white">pogon@...</Badge>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}
