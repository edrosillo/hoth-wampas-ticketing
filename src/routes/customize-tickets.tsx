import { useState } from 'react'
import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/customize-tickets')({
    component: CustomizeTickets,
})

const TIERS = [
    { id: 'elite', name: 'Wampa Cave Box', label: 'Elite Experience', desc: 'Full service, luxury seating', price: 450 },
    { id: 'vip', name: 'VIP Seating', label: '', desc: 'Prime viewing, lounge access', price: 185 },
    { id: 'standard', name: 'Standard Deployment', label: '', desc: 'General access, north/south stands', price: 75 },
]

function CustomizeTickets() {
    const [selectedDate, setSelectedDate] = useState<number>(5)
    const [selectedTier, setSelectedTier] = useState<string>('elite')

    const currentTier = TIERS.find(t => t.id === selectedTier) || TIERS[0]
    const totalCost = currentTier.price + (currentTier.price * 0.8) // Mocking 2 tickets cost

    return (
        <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden font-display">
            {/* Top Navigation */}
            <header className="flex items-center justify-between border-b border-white/10 px-10 py-4 bg-background-dark/80 backdrop-blur-md sticky top-0 z-50">
                <Link to="/" className="flex items-center gap-3 transition-transform hover:scale-105">
                    <img src="/hoth-wampas-logo.png" alt="Hoth Wampas Logo" className="h-20 sm:h-24 w-auto drop-shadow-lg" />
                </Link>
                <div className="flex flex-1 justify-end gap-8">
                    <nav className="flex items-center gap-8">
                        <a className="text-slate-300 hover:text-primary text-sm font-medium transition-colors" href="#">Matches</a>
                        <a className="text-primary text-sm font-medium" href="#">Tickets</a>
                        <a className="text-slate-300 hover:text-primary text-sm font-medium transition-colors" href="#">Team</a>
                        <a className="text-slate-300 hover:text-primary text-sm font-medium transition-colors" href="#">Merch</a>
                    </nav>
                    <button className="flex min-w-[100px] cursor-pointer items-center justify-center rounded-lg h-10 px-6 bg-primary text-background-dark text-sm font-bold transition-transform hover:scale-105">
                        Sign In
                    </button>
                </div>
            </header>
            <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-8">
                {/* Breadcrumbs & Title */}
                <div className="mb-8">
                    <div className="flex items-center gap-2 text-slate-400 text-sm mb-4">
                        <Link className="hover:text-ice transition-colors" to="/">Tickets</Link>
                        <span className="material-symbols-outlined text-xs">chevron_right</span>
                        <span className="text-slate-100">Customization</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold text-slate-100 tracking-tight mb-2">Ticket Customization</h1>
                    <p className="text-slate-400 max-w-2xl">Secure your coordinates for the Echo Base Stadium. Choose your mission date and deployment zone.</p>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Left Column: Selection Steps */}
                    <div className="lg:col-span-4 space-y-8">
                        {/* Step 1: Calendar */}
                        <section className="bg-slate-900/50 border border-white/10 rounded-xl p-6">
                            <div className="flex items-center gap-3 mb-6">
                                <span className="flex size-8 items-center justify-center rounded-full bg-ice/20 text-ice text-sm font-bold border border-ice/30">1</span>
                                <h2 className="text-slate-100 text-lg font-bold">Select Match Date</h2>
                            </div>
                            <div className="flex flex-col gap-4">
                                <div className="flex items-center justify-between px-2">
                                    <button className="p-2 hover:bg-white/5 rounded-full text-ice transition-colors">
                                        <span className="material-symbols-outlined">chevron_left</span>
                                    </button>
                                    <p className="text-slate-100 font-bold uppercase tracking-widest text-sm">October 2026</p>
                                    <button className="p-2 hover:bg-white/5 rounded-full text-ice transition-colors">
                                        <span className="material-symbols-outlined">chevron_right</span>
                                    </button>
                                </div>
                                <div className="grid grid-cols-7 gap-1 text-center">
                                    <span className="text-[10px] font-bold text-slate-500 py-2">SUN</span>
                                    <span className="text-[10px] font-bold text-slate-500 py-2">MON</span>
                                    <span className="text-[10px] font-bold text-slate-500 py-2">TUE</span>
                                    <span className="text-[10px] font-bold text-slate-500 py-2">WED</span>
                                    <span className="text-[10px] font-bold text-slate-500 py-2">THU</span>
                                    <span className="text-[10px] font-bold text-slate-500 py-2">FRI</span>
                                    <span className="text-[10px] font-bold text-slate-500 py-2">SAT</span>
                                    <div className="h-10"></div><div className="h-10"></div><div className="h-10"></div>
                                    {Array.from({ length: 16 }).map((_, i) => {
                                        const date = i + 1;
                                        const isSelected = selectedDate === date;
                                        const isHighlight = date === 9 || date === 13;

                                        return (
                                            <button
                                                key={date}
                                                onClick={() => setSelectedDate(date)}
                                                className={`h-10 w-full flex items-center justify-center rounded-lg transition-all
                                                    ${isSelected
                                                        ? 'bg-primary text-background-dark font-bold shadow-[0_0_15px_rgba(249,208,6,0.4)]'
                                                        : isHighlight
                                                            ? 'border border-ice/30 text-ice hover:bg-ice/10'
                                                            : 'text-slate-400 hover:bg-white/5'
                                                    }`}
                                            >
                                                {date}
                                            </button>
                                        )
                                    })}
                                </div>
                            </div>
                        </section>
                        {/* Step 2: Tier Selection */}
                        <section className="bg-slate-900/50 border border-white/10 rounded-xl p-6">
                            <div className="flex items-center gap-3 mb-6">
                                <span className="flex size-8 items-center justify-center rounded-full bg-ice/20 text-ice text-sm font-bold border border-ice/30">2</span>
                                <h2 className="text-slate-100 text-lg font-bold">Select Tier</h2>
                            </div>
                            <div className="space-y-4">
                                {TIERS.map((tier) => (
                                    <div
                                        key={tier.id}
                                        onClick={() => setSelectedTier(tier.id)}
                                        className={`group relative flex items-center justify-between p-4 rounded-lg transition-all cursor-pointer border
                                            ${selectedTier === tier.id
                                                ? 'bg-ice/5 border-primary shadow-[0_0_15px_rgba(249,208,6,0.1)]'
                                                : 'bg-slate-800/40 border-white/5 hover:border-ice/50'
                                            }`}
                                    >
                                        <div className="flex flex-col">
                                            {tier.label && <span className="text-xs font-bold text-ice uppercase tracking-widest mb-1">{tier.label}</span>}
                                            <span className="text-slate-100 font-bold">{tier.name}</span>
                                            <span className="text-xs text-slate-400 mt-1">{tier.desc}</span>
                                        </div>
                                        <div className="text-right">
                                            <span className={`block font-bold ${selectedTier === tier.id ? 'text-primary' : 'text-slate-100'}`}>
                                                {tier.price} <span className="text-[10px]">CR</span>
                                            </span>
                                            {tier.id === 'elite' && <span className="text-[10px] text-slate-500 uppercase">Per deployment</span>}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>
                    {/* Right Column: Stadium Map & Summary */}
                    <div className="lg:col-span-8 flex flex-col gap-8">
                        <div className="bg-slate-900/50 border border-white/10 rounded-xl p-8 relative overflow-hidden flex-1 min-h-[500px] flex flex-col">
                            <div className="flex justify-between items-start mb-8 relative z-10">
                                <div>
                                    <h3 className="text-xl font-bold text-slate-100">Echo Base Stadium Map</h3>
                                    <p className="text-sm text-slate-400">Sector 7-G, Southern Ridge</p>
                                </div>
                                <div className="flex gap-4">
                                    <div className="flex items-center gap-2">
                                        <span className="size-3 rounded-full bg-ice/40 shadow-[0_0_8px_rgba(165,243,252,0.4)]"></span>
                                        <span className="text-[10px] text-slate-400 font-bold uppercase">Available</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className="size-3 rounded-full bg-primary shadow-[0_0_8px_rgba(249,208,6,0.4)]"></span>
                                        <span className="text-[10px] text-slate-400 font-bold uppercase">Selected</span>
                                    </div>
                                </div>
                            </div>
                            <div className="flex-1 flex items-center justify-center stadium-grid">
                                <div className="relative w-full max-w-lg aspect-[4/3] stadium-tier">
                                    <div className="absolute inset-0 border-[20px] border-slate-800/60 rounded-[4rem] flex items-center justify-center">
                                        <div className="absolute inset-8 border-[15px] border-ice/10 rounded-[3rem] flex items-center justify-center">
                                            <div className="w-full h-full bg-slate-800/40 rounded-[2.5rem] border border-ice/20 relative overflow-hidden">
                                                <div className="absolute inset-0 flex items-center justify-center">
                                                    <div className="h-full w-px bg-ice/20"></div>
                                                    <div className="size-24 rounded-full border border-ice/20 absolute"></div>
                                                </div>
                                                <div className="absolute top-0 right-0 w-1/3 h-1/2 bg-primary/20 border-b border-l border-primary/50 cursor-pointer flex items-center justify-center">
                                                    <span className="text-[10px] font-black text-primary rotate-45">W-BOX 01</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="absolute top-1/4 right-0 transform translate-x-1/2 -translate-y-1/2 bg-background-dark/90 border border-primary p-3 rounded-lg shadow-2xl z-20">
                                        <div className="text-[10px] text-primary font-bold uppercase mb-1">Current Focus</div>
                                        <div className="text-sm font-bold text-slate-100">{currentTier.name}</div>
                                        <div className="text-xs text-slate-400">Oct {selectedDate} Mission</div>
                                    </div>
                                </div>
                            </div>
                            <div className="absolute bottom-8 left-8 flex gap-2">
                                <button className="size-10 flex items-center justify-center rounded-lg bg-slate-800/80 border border-white/10 text-slate-100 hover:bg-slate-700 transition-colors">
                                    <span className="material-symbols-outlined">zoom_in</span>
                                </button>
                                <button className="size-10 flex items-center justify-center rounded-lg bg-slate-800/80 border border-white/10 text-slate-100 hover:bg-slate-700 transition-colors">
                                    <span className="material-symbols-outlined">zoom_out</span>
                                </button>
                                <button className="size-10 flex items-center justify-center rounded-lg bg-slate-800/80 border border-white/10 text-slate-100 hover:bg-slate-700 transition-colors">
                                    <span className="material-symbols-outlined">3d_rotation</span>
                                </button>
                            </div>
                        </div>
                        <div className="bg-primary p-6 rounded-xl flex items-center justify-between shadow-[0_10px_30px_rgba(249,208,6,0.15)]">
                            <div className="flex items-center gap-6">
                                <div className="size-14 bg-background-dark flex items-center justify-center rounded-lg">
                                    <span className="material-symbols-outlined text-primary text-3xl">confirmation_number</span>
                                </div>
                                <div>
                                    <h4 className="text-background-dark font-black text-lg uppercase leading-none mb-1">Oct {selectedDate} Mission Bundle</h4>
                                    <p className="text-background-dark/70 text-sm font-bold">2x {currentTier.name}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-8">
                                <div className="text-right hidden sm:block">
                                    <span className="block text-background-dark font-black text-2xl leading-none">{totalCost} <span className="text-xs uppercase">CR</span></span>
                                    <span className="text-background-dark/60 text-[10px] font-bold uppercase">Estimated Total</span>
                                </div>
                                <Link to="/checkout" className="bg-background-dark text-primary px-8 py-4 rounded-lg font-black uppercase tracking-widest hover:scale-105 transition-transform inline-block">
                                    Confirm Mission
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
                <footer className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-sm">
                    <div className="flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
                        <p>© {new Date().getFullYear()} Hoth Wampas SC. All Galactic Rights Reserved.</p>
                        <div className="flex gap-4">
                            <a className="hover:text-ice" href="#">Privacy Protocol</a>
                            <a className="hover:text-ice" href="#">Terms of Engagement</a>
                        </div>
                    </div>
                    <div className="flex gap-4">
                        <span className="material-symbols-outlined">social_leaderboard</span>
                        <span className="material-symbols-outlined">alternate_email</span>
                        <span className="material-symbols-outlined">public</span>
                    </div>
                </footer>
            </main>
        </div>
    )
}
