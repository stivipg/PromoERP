import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "../components/ui/card"
import { Button } from "../components/ui/button"
import { Input } from "../components/ui/input"
import { Label } from "../components/ui/label"
import { Badge } from "../components/ui/badge"
import { PlusCircle, ShieldAlert, Users, UserPlus, Key, Trash2 } from "lucide-react"
import { authAPI } from "../lib/api"

const MOCK_USERS = [
    { id: 1, name: "Marko Admin", email: "marko@printshop.local", role: "Admin", status: "Active" },
    { id: 2, name: "Ana Prodaja", email: "ana@printshop.local", role: "Sales", status: "Active" },
    { id: 3, name: "Ivan Pogon", email: "ivan@printshop.local", role: "Production", status: "Active" },
    { id: 4, name: "Petar Skladište", email: "petar@printshop.local", role: "Warehouse", status: "Inactive" },
]

interface UsersPageProps {
    token: string;
}

export default function UserManagement({ token }: UsersPageProps) {
    const [users, setUsers] = useState(MOCK_USERS)
    const [showAddForm, setShowAddForm] = useState(false)
    const [loading, setLoading] = useState(false)
    const [errorMsg, setErrorMsg] = useState("")

    const handleAddUser = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setErrorMsg("")

        const form = e.target as HTMLFormElement;
        const name = (form.elements.namedItem("fullName") as HTMLInputElement).value;
        const email = (form.elements.namedItem("email") as HTMLInputElement).value;
        const role = (form.elements.namedItem("role") as HTMLSelectElement).value;

        try {
            const newUser = await authAPI.registerUser(email, role, "lozinka123", token);

            setUsers([...users, {
                id: newUser.id,
                name: name,
                email: newUser.email,
                role: newUser.role,
                status: "Active"
            }])

            setShowAddForm(false)
            alert(`Korisnik ${name} uspješno kreiran! Prijava je moguća odmah. Lozinka: lozinka123`)
        } catch (err: any) {
            setErrorMsg(err.message || "Kreiranje nije uspjelo.")
        } finally {
            setLoading(false)
        }
    }

    const handleDelete = (id: number) => {
        if (confirm("Da li ste sigurni da želite suspendovati ovog korisnika?")) {
            setUsers(users.map(u => u.id === id ? { ...u, status: "Inactive" } : u))
        }
    }

    return (
        <div className="flex flex-col xl:flex-row gap-6">

            {/* Users List */}
            <div className={`${showAddForm ? 'xl:w-2/3' : 'w-full'} space-y-6 transition-all duration-500`}>
                <div className="flex justify-between items-center bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                            <Users className="text-indigo-600" /> Upravljanje Timom
                        </h2>
                        <p className="text-slate-500 text-sm mt-1 font-medium">Pregled svih naloga zaposlenih u sistemu</p>
                    </div>
                    {!showAddForm && (
                        <Button
                            onClick={() => setShowAddForm(true)}
                            className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-md shadow-indigo-500/20"
                        >
                            <UserPlus size={18} className="mr-2" /> Dodaj Radnika
                        </Button>
                    )}
                </div>

                <Card className="border-0 shadow-sm rounded-xl overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-slate-50 border-b border-slate-100">
                                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Ime Radnika</th>
                                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Email Adresa</th>
                                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Uloga (Role)</th>
                                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Akcije</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {users.map((user) => (
                                    <tr key={user.id} className="hover:bg-slate-50/50 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="font-bold text-slate-800">{user.name}</div>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-slate-600 font-medium">{user.email}</td>
                                        <td className="px-6 py-4">
                                            <Badge
                                                variant="outline"
                                                className={`font-bold border-0 px-3 py-1 bg-slate-100 ${user.role === 'Admin' ? 'bg-amber-100 text-amber-700' :
                                                    user.role === 'Production' ? 'bg-indigo-100 text-indigo-700' :
                                                        user.role === 'Sales' ? 'bg-emerald-100 text-emerald-700' :
                                                            'text-slate-600 bg-slate-200'
                                                    }`}
                                            >
                                                {user.role === 'Admin' && <ShieldAlert size={12} className="mr-1.5 inline" />}
                                                {user.role}
                                            </Badge>
                                        </td>
                                        <td className="px-6 py-4">
                                            <Badge variant={user.status === "Active" ? "success" : "destructive"}>
                                                {user.status === "Active" ? "Aktivan" : "Suspendovan"}
                                            </Badge>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <Button variant="ghost" size="sm" onClick={() => handleDelete(user.id)} disabled={user.status === "Inactive"} className="text-rose-500 hover:text-rose-700 hover:bg-rose-50">
                                                <Trash2 size={16} />
                                            </Button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Card>
            </div>

            {/* Add User Form Sidebar */}
            {showAddForm && (
                <div className="xl:w-1/3 animate-in fade-in slide-in-from-right-8 duration-500">
                    <Card className="border-0 shadow-lg rounded-3xl sticky top-8 ring-1 ring-slate-900/5">
                        <form onSubmit={handleAddUser}>
                            <CardHeader className="border-b border-slate-50 bg-slate-50/50 pt-8 pb-6 px-8 rounded-t-3xl">
                                <CardTitle className="text-xl font-bold text-slate-800 flex items-center gap-2">
                                    <Key className="text-amber-500" /> Novi Korisnički Nalog
                                </CardTitle>
                                <p className="text-xs text-slate-500 mt-2">Dodelite sistemske privilegije novom radniku.</p>
                                {errorMsg && <p className="text-xs font-bold text-rose-500 mt-2">{errorMsg}</p>}
                            </CardHeader>
                            <CardContent className="space-y-5 px-8 py-6">

                                <div className="space-y-2">
                                    <Label htmlFor="fullName" className="text-sm font-semibold text-slate-700">Ime i Prezime</Label>
                                    <Input id="fullName" placeholder="npr. Marko Markovic" className="bg-slate-50 h-11 rounded-xl border-slate-200" required />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="email" className="text-sm font-semibold text-slate-700">Email (Korisničko Ime)</Label>
                                    <Input id="email" type="email" placeholder="marko@printshop.local" className="bg-slate-50 h-11 rounded-xl border-slate-200" required />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="role" className="text-sm font-semibold text-slate-700">Uloga (Privilegije)</Label>
                                    <select id="role" className="w-full h-11 rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm focus:ring-2 focus:ring-indigo-500 font-medium text-slate-700" required>
                                        <option value="" disabled selected>Odaberite sektor radnika</option>
                                        <option value="Admin">Administrator (Puni Pristup)</option>
                                        <option value="Sales">Prodaja (Unos naloga i cijena)</option>
                                        <option value="Production">Proizvodnja (Izvršavanje operacija)</option>
                                        <option value="Warehouse">Skladište (Upravljanje zalihama)</option>
                                    </select>
                                </div>

                                <div className="bg-amber-50 border border-amber-100 text-amber-800 p-4 rounded-xl text-xs font-medium flex gap-2 items-start mt-4">
                                    <ShieldAlert size={16} className="shrink-0 text-amber-500" />
                                    <p>Sistem će automatski generisati prvu lozinku i poslati instrukcije na navedeni email.</p>
                                </div>

                            </CardContent>
                            <CardFooter className="px-8 pb-8 pt-2 flex gap-3">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => setShowAddForm(false)}
                                    className="w-1/3 rounded-xl border-slate-200"
                                >
                                    Otkaži
                                </Button>
                                <Button
                                    type="submit"
                                    disabled={loading}
                                    className="w-2/3 rounded-xl bg-indigo-600 hover:bg-indigo-700 shadow-md shadow-indigo-500/20"
                                >
                                    {loading ? "Kreiranje..." : <><PlusCircle size={18} className="mr-2" /> Dodaj Naloga</>}
                                </Button>
                            </CardFooter>
                        </form>
                    </Card>
                </div>
            )}
        </div>
    )
}
