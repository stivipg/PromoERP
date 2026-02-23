import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "../components/ui/card"
import { Button } from "../components/ui/button"
import { Input } from "../components/ui/input"
import { Label } from "../components/ui/label"
import { PlusCircle, Loader2, Scissors, Layers, Sparkles } from "lucide-react"

export default function OrderForm() {
    const [loading, setLoading] = useState(false)

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setTimeout(() => {
            setLoading(false)
            alert("Nalog Uspješno Kreiran!")
        }, 1200)
    }

    return (
        <div className="max-w-3xl mx-auto mt-4">
            <Card className="rounded-[2.5rem] border-0 shadow-2xl shadow-indigo-900/5 bg-white overflow-hidden ring-1 ring-slate-900/5">
                <div className="h-4 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 w-full" />
                <form onSubmit={handleSubmit}>
                    <CardHeader className="px-10 pt-10 pb-6 text-center">
                        <div className="mx-auto w-16 h-16 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mb-4 ring-8 ring-indigo-50/50">
                            <Sparkles size={28} />
                        </div>
                        <CardTitle className="text-3xl font-extrabold text-slate-800 tracking-tight">Kreiraj Novi Nalog</CardTitle>
                        <p className="text-slate-500 mt-2 font-medium">Unesite specifikacije klijenta i detalje za proizvodnju</p>
                    </CardHeader>
                    <CardContent className="space-y-8 px-10">

                        <div className="bg-slate-50/50 p-6 rounded-3xl border border-slate-100 space-y-6">
                            <h4 className="font-bold text-lg flex items-center gap-2 text-indigo-900">
                                <Layers size={20} className="text-indigo-500" /> Osnovni Podaci
                            </h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-3">
                                    <Label htmlFor="customer" className="text-slate-600 font-semibold px-1">ID Klijenta</Label>
                                    <Input id="customer" className="h-12 rounded-2xl bg-white border-slate-200 focus-visible:ring-indigo-500 shadow-sm" placeholder="npr. 101" required />
                                </div>

                                <div className="space-y-3">
                                    <Label htmlFor="description" className="text-slate-600 font-semibold px-1">Naziv Posla</Label>
                                    <Input id="description" className="h-12 rounded-2xl bg-white border-slate-200 focus-visible:ring-indigo-500 shadow-sm" placeholder="npr. 1000x A4 Letak" required />
                                </div>

                                <div className="space-y-3">
                                    <Label htmlFor="deadline" className="text-slate-600 font-semibold px-1">Rok Isporuke</Label>
                                    <Input id="deadline" type="date" className="h-12 rounded-2xl bg-white border-slate-200 focus-visible:ring-indigo-500 shadow-sm text-slate-600" required />
                                </div>
                                <div className="space-y-3">
                                    <Label htmlFor="price" className="text-slate-600 font-semibold px-1">Cijena (BAM)</Label>
                                    <Input id="price" type="number" step="0.01" className="h-12 rounded-2xl bg-white border-slate-200 focus-visible:ring-indigo-500 shadow-sm" placeholder="0.00" />
                                </div>
                            </div>
                        </div>

                        <div className="bg-indigo-50/50 p-6 rounded-3xl border border-indigo-100/50 space-y-6">
                            <h4 className="font-bold text-lg flex items-center gap-2 text-indigo-900">
                                <Scissors size={20} className="text-indigo-500" /> Tehničke Specifikacije
                            </h4>
                            <div className="space-y-3">
                                <Label htmlFor="specs" className="text-slate-600 font-semibold px-1">Materijal i Format</Label>
                                <Input id="specs" className="h-12 rounded-2xl bg-white border-white focus-visible:ring-indigo-500 shadow-sm" placeholder="npr. Format A4, 135g sjajni, 4/4 CMYK" required />
                            </div>
                            <div className="space-y-3">
                                <Label htmlFor="fileUrl" className="text-slate-600 font-semibold px-1">URL Dizajna / PDF</Label>
                                <Input id="fileUrl" type="url" className="h-12 rounded-2xl bg-white border-white focus-visible:ring-indigo-500 shadow-sm" placeholder="https://drive.google.com/..." />
                            </div>
                        </div>

                    </CardContent>
                    <CardFooter className="px-10 pb-10 pt-4 flex justify-between items-center border-t border-slate-50 mt-4">
                        <Button variant="ghost" type="button" className="text-slate-500 hover:text-slate-800 rounded-2xl px-6 h-12 font-semibold">
                            Otkaži
                        </Button>
                        <Button
                            type="submit"
                            disabled={loading}
                            className="rounded-2xl px-8 h-12 bg-indigo-600 hover:bg-indigo-700 text-white font-bold shadow-lg shadow-indigo-500/30 transition-all hover:-translate-y-0.5"
                        >
                            {loading ? (
                                <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Kreiranje...</>
                            ) : (
                                <><PlusCircle className="mr-2 h-5 w-5" /> Zaprimi Nalog</>
                            )}
                        </Button>
                    </CardFooter>
                </form>
            </Card>
        </div>
    )
}
