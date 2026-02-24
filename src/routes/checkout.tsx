import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/checkout')({
    component: Checkout,
})

function Checkout() {
    return (
        <div className="relative flex flex-col min-h-screen w-full overflow-x-hidden font-display">
            {/* Top Navigation */}
            <header className="flex items-center justify-between whitespace-nowrap border-b border-white/10 px-6 lg:px-20 py-4 bg-background-dark/80 backdrop-blur-md sticky top-0 z-50">
                <Link to="/" className="flex items-center gap-3 transition-transform hover:scale-105">
                    <img src="/hoth-wampas-logo.png" alt="Hoth Wampas Logo" className="h-20 sm:h-24 w-auto drop-shadow-lg" />
                </Link>
                <div className="flex flex-1 justify-end gap-8 items-center">
                    <nav className="hidden md:flex items-center gap-8">
                        <Link className="text-sm font-medium hover:text-primary transition-colors text-slate-300" to="/customize-tickets">TICKETS</Link>
                        <a className="text-sm font-medium hover:text-primary transition-colors text-slate-300" href="#">SCHEDULE</a>
                        <a className="text-sm font-medium hover:text-primary transition-colors text-slate-300" href="#">ROSTER</a>
                        <a className="text-sm font-medium hover:text-primary transition-colors text-slate-300" href="#">SHOP</a>
                    </nav>
                    <button className="bg-primary text-background-dark px-5 py-2 rounded-lg text-sm font-bold uppercase tracking-wider hover:brightness-110 transition-all">
                        Account
                    </button>
                </div>
            </header>
            <main className="flex-1 max-w-7xl mx-auto w-full px-6 lg:px-20 py-10">
                {/* Breadcrumbs */}
                <div className="flex flex-wrap gap-2 mb-8 items-center">
                    <Link className="text-slate-400 text-sm font-medium hover:text-primary transition-colors" to="/">Home</Link>
                    <span className="text-slate-400 text-sm font-medium material-symbols-outlined text-xs">chevron_right</span>
                    <Link className="text-slate-400 text-sm font-medium hover:text-primary transition-colors" to="/customize-tickets">Tickets</Link>
                    <span className="text-slate-400 text-sm font-medium material-symbols-outlined text-xs">chevron_right</span>
                    <span className="text-slate-100 text-sm font-bold">Checkout</span>
                </div>
                {/* Header Section */}
                <div className="mb-10">
                    <h1 className="text-4xl lg:text-5xl font-black uppercase tracking-tighter mb-2 italic">Finalize Your Mission</h1>
                    <p className="text-slate-400 text-lg">Secure your perimeter. The battle for the Echo Base Cup begins soon.</p>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                    {/* Left Column: Checkout Forms */}
                    <div className="lg:col-span-7 space-y-10">
                        {/* Delivery Section */}
                        <section>
                            <div className="flex items-center gap-3 mb-6">
                                <span className="material-symbols-outlined text-primary">local_shipping</span>
                                <h2 className="text-2xl font-bold tracking-tight uppercase">Ticket Delivery</h2>
                            </div>
                            <div className="bg-slate-900/50 border border-white/10 rounded-xl p-6">
                                <label className="flex items-center gap-4 cursor-pointer">
                                    <input defaultChecked className="w-5 h-5 text-primary focus:ring-primary border-slate-700 bg-transparent" name="delivery" type="radio" />
                                    <div className="flex-1">
                                        <p className="font-bold text-lg text-slate-100">Digital Holo-Pass</p>
                                        <p className="text-slate-400 text-sm">Instant delivery to your mobile device and email.</p>
                                    </div>
                                    <span className="text-primary font-bold">FREE</span>
                                </label>
                            </div>
                        </section>
                        {/* Payment Section */}
                        <section>
                            <div className="flex items-center gap-3 mb-6">
                                <span className="material-symbols-outlined text-primary">payments</span>
                                <h2 className="text-2xl font-bold tracking-tight uppercase">Payment Information</h2>
                            </div>
                            <div className="bg-slate-900/50 border border-white/10 rounded-xl p-6 space-y-6">
                                <div className="grid grid-cols-1 gap-4">
                                    <div>
                                        <label className="block text-xs font-bold uppercase mb-2 text-slate-400">Name on Card</label>
                                        <input className="w-full bg-slate-800/50 border border-white/5 rounded-lg p-3 text-slate-100 focus:ring-2 focus:ring-primary" placeholder="Luke Skywalker" type="text" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold uppercase mb-2 text-slate-400">Card Number</label>
                                        <div className="relative">
                                            <input className="w-full bg-slate-800/50 border border-white/5 rounded-lg p-3 text-slate-100 focus:ring-2 focus:ring-primary pl-12" placeholder="0000 0000 0000 0000" type="text" />
                                            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">credit_card</span>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-xs font-bold uppercase mb-2 text-slate-400">Expiry Date</label>
                                            <input className="w-full bg-slate-800/50 border border-white/5 rounded-lg p-3 text-slate-100 focus:ring-2 focus:ring-primary" placeholder="MM/YY" type="text" />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-bold uppercase mb-2 text-slate-400">CVV</label>
                                            <input className="w-full bg-slate-800/50 border border-white/5 rounded-lg p-3 text-slate-100 focus:ring-2 focus:ring-primary" placeholder="123" type="text" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>
                        {/* Billing Address */}
                        <section>
                            <div className="flex items-center gap-3 mb-6">
                                <span className="material-symbols-outlined text-primary">location_on</span>
                                <h2 className="text-2xl font-bold tracking-tight uppercase">Billing Address</h2>
                            </div>
                            <div className="bg-slate-900/50 border border-white/10 rounded-xl p-6 space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="md:col-span-2">
                                        <label className="block text-xs font-bold uppercase mb-2 text-slate-400">Street Address</label>
                                        <input className="w-full bg-slate-800/50 border border-white/5 rounded-lg p-3 text-slate-100 focus:ring-2 focus:ring-primary" placeholder="Echo Base, Sector 7G" type="text" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold uppercase mb-2 text-slate-400">City</label>
                                        <input className="w-full bg-slate-800/50 border border-white/5 rounded-lg p-3 text-slate-100 focus:ring-2 focus:ring-primary" placeholder="North Ridge" type="text" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold uppercase mb-2 text-slate-400">Planet / Region</label>
                                        <input className="w-full bg-slate-800/50 border border-white/5 rounded-lg p-3 text-slate-100 focus:ring-2 focus:ring-primary" placeholder="Hoth" type="text" />
                                    </div>
                                </div>
                            </div>
                        </section>
                    </div>
                    {/* Right Column: Order Summary */}
                    <aside className="lg:col-span-5 sticky top-24">
                        <div className="bg-slate-900/80 rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
                            <div className="bg-primary/10 border-b border-primary/20 p-6 text-slate-100 text-center sm:text-left">
                                <h2 className="text-xl font-bold uppercase tracking-widest italic text-primary">Order Summary</h2>
                            </div>
                            <div className="p-6 space-y-6">
                                {/* Selected Match Card */}
                                <div className="flex gap-4">
                                    <div className="w-24 h-24 rounded-lg bg-center bg-cover flex-shrink-0 border border-white/10 shadow-inner" data-alt="Action shot of a snowy soccer match" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBu1FZOZ1v0iUxuJXRE-azFkZp1reY6W60oKvVEp1Fw0IXeXM3b75MjU1lADNQk1dGXAZIn9JInm2sef3OlkfdF9VUhgXLdXQGIXfDG1b8QKkMAnY6ax2kqWdFHGqmed6taYLjDu33TKdeGenRgseA26-Cd6uDGJaST6V4_KmI5vFBsrIJjmVWCu95uNgMCmy5IKlDUzqzts7XJGuT33NdPELqbmKBOJ30uFDw6lKq0Yzm4LXS6syaBNQ0TBXjc6mOgJY0xhQiwpXI')" }}></div>
                                    <div className="flex-1">
                                        <p className="text-primary text-xs font-bold uppercase mb-1">Upcoming Match</p>
                                        <h3 className="font-bold text-lg leading-tight mb-1 text-slate-100">Hoth Wampas vs. Tatooine Suns</h3>
                                        <p className="text-slate-400 text-sm">Sunday, Nov 24 • 19:00</p>
                                        <p className="text-slate-400 text-sm">Echo Base Arena</p>
                                    </div>
                                </div>
                                <hr className="border-white/10" />
                                {/* Seat Details */}
                                <div className="space-y-3 text-sm sm:text-base text-slate-300">
                                    <div className="flex justify-between items-center">
                                        <span className="text-slate-400">Section 112, Row 4</span>
                                        <span className="font-medium text-slate-100">2 Tickets</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-slate-400">Seat Price (450 CR x 2)</span>
                                        <span className="font-medium text-slate-100">900 CR</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-slate-400">Thermal Processing Fee</span>
                                        <span className="font-medium text-slate-100">25 CR</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-slate-400">Facility Maintenance</span>
                                        <span className="font-medium text-slate-100">10 CR</span>
                                    </div>
                                </div>
                                <hr className="border-white/10" />
                                {/* Total */}
                                <div className="flex justify-between items-end">
                                    <div>
                                        <p className="text-xs font-bold uppercase text-slate-400">Total Amount</p>
                                        <p className="text-3xl font-black text-slate-100 tracking-tighter">935 <span className="text-lg">CR</span></p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-xs text-slate-500">All prices in Imperial Credits</p>
                                    </div>
                                </div>
                                {/* CTA Button */}
                                <button className="w-full bg-primary text-background-dark py-4 rounded-xl font-black uppercase text-lg tracking-widest hover:scale-[1.02] active:scale-95 transition-all shadow-[0_0_20px_rgba(249,208,6,0.3)]">
                                    Confirm &amp; Pay Now
                                </button>
                                <p className="text-center text-xs text-slate-400">
                                    By clicking 'Confirm &amp; Pay', you agree to the Echo Base Arena <a className="underline hover:text-primary transition-colors" href="#">Terms of Admission</a>.
                                </p>
                            </div>
                        </div>
                        {/* Secure Shield */}
                        <div className="mt-6 flex items-center justify-center gap-2 text-slate-400 text-sm">
                            <span className="material-symbols-outlined text-lg">verified_user</span>
                            <span>Encrypted Holo-Transaction</span>
                        </div>
                    </aside>
                </div>
            </main>
            {/* Footer */}
            <footer className="mt-20 border-t border-white/10 py-10 px-6 lg:px-20 text-center text-slate-400 text-sm bg-background-darker">
                <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex items-center gap-3 opacity-50 grayscale">
                        <img src="/hoth-wampas-logo.png" alt="Hoth Wampas Logo" className="h-6 w-auto" />
                        <span className="font-bold uppercase tracking-widest">Hoth Wampas Athletic Club</span>
                    </div>
                    <div className="flex gap-8">
                        <a className="hover:text-primary transition-colors" href="#">Support</a>
                        <a className="hover:text-primary transition-colors" href="#">Privacy</a>
                        <a className="hover:text-primary transition-colors" href="#">Legal</a>
                    </div>
                    <p>© {new Date().getFullYear()} Hoth Wampas FC. All Rights Reserved.</p>
                </div>
            </footer>
        </div>
    )
}
