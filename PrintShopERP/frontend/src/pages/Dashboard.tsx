import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card"
import { Badge } from "../components/ui/badge"
import { ArrowUpRight, CheckCircle2, AlertTriangle, Clock, Box, ArrowRight } from "lucide-react"

// Mock Data from the screenshot
const KPI_METRICS = [
    { title: "AKTIVNI NALOZI", value: "1", subtitle: "U produkciji", icon: <ArrowUpRight size={20} className="text-amber-500" />, bgColor: "bg-amber-50" },
    { title: "SPREMNI ZA ISPORUKU", value: "1", subtitle: "Čekaju pickup", icon: <CheckCircle2 size={20} className="text-emerald-500" />, bgColor: "bg-emerald-50" },
    { title: "KASNE NALOZI", value: "5", subtitle: "Odmah reagovati", icon: <AlertTriangle size={20} className="text-rose-500" />, bgColor: "bg-rose-50" },
    { title: "RADNI NALOZI AKTIVNI", value: "2", subtitle: "Izvršioci rade", icon: <Clock size={20} className="text-blue-500" />, bgColor: "bg-blue-50" },
]

const RECENT_ORDERS = [
    { id: "NAL-2024-0145", status: "Nacrt", statusType: "secondary", title: "Vizit karte 500 kom", client: "Studio Pixel", price: "15.000 RSD", delay: "Kasni 419 dana" },
    { id: "NAL-2024-0143", status: "Odobreno", statusType: "success", title: "Flajeri A5 - zimska akcija", client: "Marketing Pro d.o.o.", price: "42.000 RSD", delay: "Kasni 425 dana" },
    { id: "NAL-2024-0142", status: "Produkcija", statusType: "warning", title: "Katalog proleće 2024", client: "Agencija Fresh", price: "185.000 RSD", delay: "Kasni 427 dana" },
    { id: "NAL-2024-0140", status: "Poslato", statusType: "info", title: "Rollup baneri 3 kom", client: "Marketing Pro d.o.o.", price: "28.500 RSD", delay: "Kasni 422 dana" },
    { id: "NAL-2024-0144", status: "Spreman", statusType: "success", title: "Posteri B1 - 50 kom", client: "Jumbo Commerce", price: "68.000 RSD", delay: "Kasni 429 dana" },
]

const MATERIALS = [
    { name: "Kunstdruk 130g", amount: "2400 araka", percentage: 80, color: "bg-emerald-500" },
    { name: "Offset 80g", amount: "180 araka", percentage: 10, color: "bg-rose-500", warning: "Ispod minimuma (500 araka)" },
    { name: "Cyan tinta", amount: "8.5 kg", percentage: 65, color: "bg-emerald-500" },
    { name: "Magenta tinta", amount: "3.2 kg", percentage: 15, color: "bg-rose-500", warning: "Ispod minimuma (5 kg)" },
    { name: "Yellow tinta", amount: "12.1 kg", percentage: 75, color: "bg-emerald-500" },
]

export default function Dashboard() {
    return (
        <div className="flex flex-col xl:flex-row gap-6">
            <div className="flex-1 space-y-6">

                {/* KPI Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {KPI_METRICS.map((kpi, idx) => (
                        <Card key={idx} className="border-0 shadow-sm rounded-xl">
                            <CardContent className="p-5 flex flex-col h-full justify-between">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <p className="text-[10px] font-bold text-slate-500 tracking-wider mb-1">{kpi.title}</p>
                                        <h3 className="text-3xl font-extrabold text-slate-800">{kpi.value}</h3>
                                    </div>
                                    <div className={`p-2 rounded-lg ${kpi.bgColor}`}>
                                        {kpi.icon}
                                    </div>
                                </div>
                                <p className="text-xs text-slate-400 font-medium">{kpi.subtitle}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {/* Recent Orders List */}
                <Card className="border-0 shadow-sm rounded-xl">
                    <CardHeader className="p-5 flex flex-row items-center justify-between border-b border-slate-100">
                        <CardTitle className="text-base font-bold text-slate-800">Poslednji nalozi</CardTitle>
                        <a href="#" className="text-xs font-semibold text-indigo-600 flex items-center hover:text-indigo-800">Svi nalozi <ArrowRight size={14} className="ml-1" /></a>
                    </CardHeader>
                    <CardContent className="p-0">
                        {RECENT_ORDERS.map((order, idx) => (
                            <div key={idx} className="flex items-center justify-between p-5 border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors">
                                <div className="space-y-1">
                                    <div className="flex items-center gap-2">
                                        <span className="text-xs font-bold text-slate-400 tracking-wide">{order.id}</span>
                                        <Badge variant={order.statusType as any} className="px-2 font-bold">{order.status}</Badge>
                                    </div>
                                    <h4 className="text-sm font-bold text-slate-800">{order.title}</h4>
                                    <p className="text-xs text-slate-500">{order.client}</p>
                                </div>
                                <div className="text-right space-y-1">
                                    <p className="text-sm font-bold text-slate-800">{order.price}</p>
                                    <p className="text-xs font-semibold text-rose-500">{order.delay}</p>
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </Card>
            </div>

            {/* Right Sidebar Widgets */}
            <div className="w-full xl:w-96 space-y-6">

                {/* Material Stock */}
                <Card className="border-0 shadow-sm rounded-xl">
                    <CardHeader className="p-5 border-b border-slate-100 flex flex-row items-center gap-2">
                        <Box size={18} className="text-slate-400" />
                        <CardTitle className="text-base font-bold text-slate-800">Stanje materijala</CardTitle>
                    </CardHeader>
                    <CardContent className="p-5 space-y-6">
                        {MATERIALS.map((mat, idx) => (
                            <div key={idx} className="space-y-2">
                                <div className="flex justify-between text-xs font-bold">
                                    <span className="text-slate-700">{mat.name}</span>
                                    <span className="text-slate-500">{mat.amount}</span>
                                </div>
                                <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                                    <div className={`h-full ${mat.color} rounded-full`} style={{ width: `${mat.percentage}%` }} />
                                </div>
                                {mat.warning && (
                                    <p className="text-[10px] font-bold text-rose-500 flex items-center gap-1">
                                        <AlertTriangle size={10} /> {mat.warning}
                                    </p>
                                )}
                            </div>
                        ))}
                    </CardContent>
                </Card>

                {/* Delayed Orders Alert */}
                <Card className="border-0 shadow-sm rounded-xl bg-rose-50/50 outline outline-1 outline-rose-100">
                    <CardHeader className="p-5 pb-3 flex flex-row items-center gap-2 text-rose-600">
                        <AlertTriangle size={18} />
                        <CardTitle className="text-sm font-bold">Kasni nalozi</CardTitle>
                    </CardHeader>
                    <CardContent className="p-5 pt-0 space-y-3">
                        <div className="text-xs font-semibold text-rose-600 space-y-2">
                            <p>NAL-2024-0142 — Agencija Fresh</p>
                            <p>NAL-2024-0143 — Marketing Pro d.o.o.</p>
                            <p>NAL-2024-0144 — Jumbo Commerce</p>
                            <p>NAL-2024-0145 — Studio Pixel</p>
                            <p>NAL-2024-0140 — Marketing Pro d.o.o.</p>
                        </div>
                    </CardContent>
                </Card>

            </div>
        </div>
    )
}
