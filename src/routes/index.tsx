import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: LandingPage,
})

function LandingPage() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden font-display">
      <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-background-dark/80 backdrop-blur-md px-6 lg:px-20 py-4">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link to="/" className="flex items-center gap-3 transition-transform hover:scale-105">
            <img src="/hoth-wampas-logo.png" alt="Hoth Wampas Logo" className="h-20 sm:h-24 w-auto drop-shadow-lg" />
          </Link>
          <nav className="hidden items-center gap-10 lg:flex">
            <a className="text-sm font-semibold uppercase tracking-widest text-slate-300 transition-colors hover:text-primary" href="#">Team Roster</a>
            <a className="text-sm font-semibold uppercase tracking-widest text-slate-300 transition-colors hover:text-primary" href="#">Schedule</a>
            <a className="text-sm font-semibold uppercase tracking-widest text-slate-300 transition-colors hover:text-primary" href="#">Tickets</a>
            <a className="text-sm font-semibold uppercase tracking-widest text-slate-300 transition-colors hover:text-primary" href="#">Store</a>
            <a className="text-sm font-semibold uppercase tracking-widest text-slate-300 transition-colors hover:text-primary" href="#">Fan Zone</a>
          </nav>
          <div className="flex items-center gap-4">
            <Link to="/customize-tickets" className="hidden rounded-lg bg-primary px-6 py-2.5 text-sm font-bold uppercase tracking-wider text-background-dark transition-transform hover:scale-105 active:scale-95 sm:block">
              Buy Tickets
            </Link>
          </div>
        </div>
      </header>
      <main className="flex-1">
        <section className="relative @container">
          <div className="relative min-h-[700px] w-full overflow-hidden bg-slate-900">
            <div className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-60" data-alt="Futuristic soccer stadium in Hoth ice field" style={{ backgroundImage: 'linear-gradient(to bottom, rgba(26, 28, 30, 0.4), rgba(26, 28, 30, 0.9)), url("https://lh3.googleusercontent.com/aida-public/AB6AXuAcGggXBrRpy86rEwfjVwOzJJJrRy4SqIv1Xdo0cQG2mDvdXYUnCazJHz79bt5n4ZPWzTJoVUAhNCtu-TujvvX9vdlAURtGLdhOX8OKK7UzHWCBCwWcx7yuDchT6lMmmkXCHEq54CyP4MNZY0VpGwiPVUqkkV1Psr80wn0dyoiCKkSYlnyiVtz00ETr2V4c5PMsKaj9bFN0Ocq7lsyY9ynTrY_6upYsUBl5RYsEsKCZduHLna97XdI-_q3XSFzGzfcCaEGhVIFXUjg")' }}>
            </div>
            <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col items-center justify-center px-6 py-32 text-center">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1 text-xs font-bold uppercase tracking-[0.2em] text-primary">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-primary"></span>
                </span>
                Live from the Outer Rim
              </div>
              <h1 className="max-w-4xl text-5xl font-black uppercase leading-none tracking-tighter text-white sm:text-7xl lg:text-8xl">
                Experience Soccer on the <span className="text-primary">Frozen Tundra</span>
              </h1>
              <p className="mt-8 max-w-2xl text-lg font-light leading-relaxed text-slate-300 sm:text-xl">
                Join the Hoth Wampas as we defend our home field in the most extreme conditions in the galaxy. High-stakes soccer meets the unforgiving ice.
              </p>
              <div className="mt-12 flex flex-col gap-4 sm:flex-row">
                <Link to="/customize-tickets" className="rounded-lg bg-primary px-10 py-5 text-lg font-black uppercase tracking-widest text-background-dark shadow-2xl shadow-primary/20 transition-all hover:scale-105 hover:bg-white active:scale-95 inline-block">
                  Buy Tickets Now
                </Link>
                <button className="rounded-lg border border-white/20 bg-white/5 px-10 py-5 text-lg font-bold uppercase tracking-widest text-white backdrop-blur-sm transition-all hover:bg-white/10 text-center">
                  View Schedule
                </button>
              </div>
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background-dark to-transparent"></div>
          </div>
        </section>

        {/* Medium Logo Display */}
        <section className="bg-background-dark py-4 flex justify-center border-b border-white/5">
          <img src="/hoth-wampas-logo.png" alt="Official Hoth Wampas Logo" className="h-64 sm:h-80 w-auto mix-blend-screen drop-shadow-2xl" />
        </section>

        <section className="bg-background-dark py-12 border-y border-white/5">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-5 space-y-8">
                <div>
                  <span className="text-hoth-blue text-sm font-black uppercase tracking-[0.3em]">Last Match Summary</span>
                  <h2 className="text-4xl font-black uppercase tracking-tighter text-white mt-2">Victory in the <span className="text-primary">Dunes</span></h2>
                </div>
                <div className="bg-slate-900/40 border border-white/10 rounded-2xl p-8 backdrop-blur-sm">
                  <div className="flex items-center justify-between gap-4">
                    <div className="text-center flex-1">
                      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-xl bg-primary/10 border border-primary/20 mb-3">
                        <img src="/hoth-wampas-logo.png" alt="Hoth Wampas Logo" className="h-10 w-auto mix-blend-screen" />
                      </div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Hoth Wampas</p>
                    </div>
                    <div className="flex flex-col items-center">
                      <div className="flex items-center gap-4">
                        <span className="text-6xl font-black text-primary drop-shadow-[0_0_10px_rgba(249,208,6,0.5)]">3</span>
                        <span className="text-2xl font-black text-slate-600">-</span>
                        <span className="text-6xl font-black text-slate-300">1</span>
                      </div>
                      <span className="mt-2 rounded-full bg-green-500/10 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-green-500 border border-green-500/20">Final Score</span>
                    </div>
                    <div className="text-center flex-1">
                      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-xl bg-orange-500/10 border border-orange-500/20 mb-3">
                        <span className="material-symbols-outlined text-4xl text-orange-500 font-bold">sunny</span>
                      </div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Tusken Raiders</p>
                    </div>
                  </div>
                  <div className="mt-8 text-center border-t border-white/5 pt-6">
                    <p className="text-sm font-medium text-slate-500 uppercase tracking-widest">Match Venue: Mos Eisley Colosseum</p>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-7 space-y-10">
                <div className="flex items-center gap-3">
                  <div className="h-1 w-12 bg-primary"></div>
                  <h3 className="text-2xl font-black uppercase tracking-tighter text-white">Match Day Performance</h3>
                </div>
                <div className="space-y-8">
                  <div className="space-y-3">
                    <div className="flex items-end justify-between">
                      <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-hoth-blue text-xl">sports_soccer</span>
                        <span className="text-sm font-black uppercase tracking-widest text-slate-300">Possession</span>
                      </div>
                      <span className="text-3xl font-black text-primary drop-shadow-[0_0_10px_rgba(249,208,6,0.5)]">64%</span>
                    </div>
                    <div className="h-3 w-full rounded-full bg-slate-800 overflow-hidden">
                      <div className="h-full w-[64%] bg-hoth-blue shadow-[0_0_15px_rgba(165,243,252,0.3)] rounded-full transition-all"></div>
                    </div>
                    <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-slate-500">
                      <span>Wampas</span>
                      <span>Raiders</span>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-end justify-between">
                      <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-hoth-blue text-xl">target</span>
                        <span className="text-sm font-black uppercase tracking-widest text-slate-300">Shots on Goal</span>
                      </div>
                      <span className="text-3xl font-black text-primary drop-shadow-[0_0_10px_rgba(249,208,6,0.5)]">18</span>
                    </div>
                    <div className="h-3 w-full rounded-full bg-slate-800 overflow-hidden">
                      <div className="h-full w-[75%] bg-hoth-blue shadow-[0_0_15px_rgba(165,243,252,0.3)] rounded-full transition-all"></div>
                    </div>
                    <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-slate-500">
                      <span>Wampas</span>
                      <span>Raiders (6)</span>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-end justify-between">
                      <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-hoth-blue text-xl">front_hand</span>
                        <span className="text-sm font-black uppercase tracking-widest text-slate-300">Total Saves</span>
                      </div>
                      <span className="text-3xl font-black text-primary drop-shadow-[0_0_10px_rgba(249,208,6,0.5)]">12</span>
                    </div>
                    <div className="h-3 w-full rounded-full bg-slate-800 overflow-hidden">
                      <div className="h-full w-[88%] bg-hoth-blue shadow-[0_0_15px_rgba(165,243,252,0.3)] rounded-full transition-all"></div>
                    </div>
                    <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-slate-500">
                      <span>Successful</span>
                      <span>Missed</span>
                    </div>
                  </div>
                </div>
                <div className="pt-4">
                  <button className="group flex items-center gap-4 text-xs font-black uppercase tracking-[0.2em] text-hoth-blue hover:text-white transition-colors">
                    Download Advanced Tactical Report
                    <span className="material-symbols-outlined text-sm transition-transform group-hover:translate-x-1">download</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="mx-auto max-w-7xl px-6 py-24">
          <div className="mb-16 flex items-end justify-between">
            <div className="max-w-2xl">
              <h2 className="text-4xl font-bold uppercase tracking-tighter text-white sm:text-5xl">The Wampas <span className="text-primary">Squad</span></h2>
              <p className="mt-4 text-slate-400">The most feared athletes in the galaxy, bred for survival and speed.</p>
            </div>
            <a className="hidden items-center gap-2 text-sm font-bold uppercase tracking-widest text-primary hover:underline sm:flex" href="#">
              Full Roster <span className="material-symbols-outlined">arrow_forward</span>
            </a>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            <div className="group relative overflow-hidden rounded-xl bg-slate-800/50 p-4 transition-all hover:bg-slate-800">
              <div className="aspect-[3/4] overflow-hidden rounded-lg">
                <img className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" data-alt="Towering hairy Wookiee soccer goalkeeper" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBRq3VMB_DcoMHorSmKcPgNcjyEyqqab9oJbzmtoQWZsAVId48mEixoSwgLNQgDgEJLKvk66rLV2E-Kb1mzsJTDAa8FMcdv5LMRQ_ltfVwVVvfQsDXeNd8EpcOCwQDVZRytiWkpffUofm8GxzeJWBccjagX91EyqpdNdrAAPtGNSeSk1iYYGWbGm3E91ib2aYp8q9Tc0dKE51swBJei0XyXma1nX59_8sa89Ft2p2JVpIX3nhpPZJGjfdYvnNdh0b6QwcLzg6aJ7ww" />
              </div>
              <div className="mt-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-bold text-white">Chewbacca</h3>
                  <span className="rounded-md bg-primary/20 px-2 py-1 text-[10px] font-black uppercase tracking-widest text-primary">GK #00</span>
                </div>
                <p className="text-sm font-medium text-primary/80 uppercase tracking-widest mt-1">Goalkeeper (Wookiee)</p>
                <div className="mt-4 h-px w-full bg-white/10"></div>
                <p className="mt-4 text-sm italic text-slate-400">"The Great Wall of Kashyyyk. No thermal detonator or ball gets past him."</p>
              </div>
            </div>
            <div className="group relative overflow-hidden rounded-xl bg-slate-800/50 p-4 transition-all hover:bg-slate-800">
              <div className="aspect-[3/4] overflow-hidden rounded-lg">
                <img className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-110" data-alt="Blue-skinned Twi'lek midfielder in soccer gear" src="/aayla_secura.png" />
              </div>
              <div className="mt-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-bold text-white">Aayla Secura</h3>
                  <span className="rounded-md bg-primary/20 px-2 py-1 text-[10px] font-black uppercase tracking-widest text-primary">MID #07</span>
                </div>
                <p className="text-sm font-medium text-primary/80 uppercase tracking-widest mt-1">Midfielder (Twi'lek)</p>
                <div className="mt-4 h-px w-full bg-white/10"></div>
                <p className="mt-4 text-sm italic text-slate-400">"Master of the Midfield. Precise movements and force-like vision."</p>
              </div>
            </div>
            <div className="group relative overflow-hidden rounded-xl bg-slate-800/50 p-4 transition-all hover:bg-slate-800">
              <div className="aspect-[3/4] overflow-hidden rounded-lg">
                <img className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" data-alt="Large purple-skinned alien defender athlete" src="/zeb_orreilos.png" />
              </div>
              <div className="mt-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-bold text-white">Zeb Orrelios</h3>
                  <span className="rounded-md bg-primary/20 px-2 py-1 text-[10px] font-black uppercase tracking-widest text-primary">DEF #14</span>
                </div>
                <p className="text-sm font-medium text-primary/80 uppercase tracking-widest mt-1">Defender (Lasat)</p>
                <div className="mt-4 h-px w-full bg-white/10"></div>
                <p className="mt-4 text-sm italic text-slate-400">"The Muscle. Physical dominance that makes strikers think twice."</p>
              </div>
            </div>
          </div>
        </section>
        <section className="bg-primary/5 py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mb-16 text-center">
              <h2 className="text-4xl font-black uppercase tracking-tighter text-white sm:text-5xl">Why Support the <span className="text-primary">Wampas?</span></h2>
              <p className="mx-auto mt-4 max-w-xl text-slate-400">More than just a team, we are the pride of the Outer Rim and the keepers of the ice.</p>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              <div className="group rounded-2xl border border-white/5 bg-slate-900/50 p-8 transition-all hover:border-primary/50 hover:bg-slate-900">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-primary text-background-dark transition-transform group-hover:rotate-12">
                  <span className="material-symbols-outlined text-3xl font-bold">thermostat</span>
                </div>
                <h3 className="text-xl font-bold text-white">Icy Resilience</h3>
                <p className="mt-3 leading-relaxed text-slate-400">We thrive in temperatures that freeze most teams solid. Our home advantage is absolute zero.</p>
              </div>
              <div className="group rounded-2xl border border-white/5 bg-slate-900/50 p-8 transition-all hover:border-primary/50 hover:bg-slate-900">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-primary text-background-dark transition-transform group-hover:rotate-12">
                  <span className="material-symbols-outlined text-3xl font-bold">groups</span>
                </div>
                <h3 className="text-xl font-bold text-white">Alien Diversity</h3>
                <p className="mt-3 leading-relaxed text-slate-400">A roster featuring the finest athletes from across the stars, each bringing unique biological advantages.</p>
              </div>
              <div className="group rounded-2xl border border-white/5 bg-slate-900/50 p-8 transition-all hover:border-primary/50 hover:bg-slate-900">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-primary text-background-dark transition-transform group-hover:rotate-12">
                  <span className="material-symbols-outlined text-3xl font-bold">shield</span>
                </div>
                <h3 className="text-xl font-bold text-white">Galactic Pride</h3>
                <p className="mt-3 leading-relaxed text-slate-400">Representing the Hoth system with honor. We are the bastion of sportsmanship in the Outer Rim.</p>
              </div>
            </div>
          </div>
        </section>
        <section className="mx-auto max-w-7xl px-6 py-24">
          <div className="relative overflow-hidden rounded-[2rem] bg-slate-900 px-8 py-20 text-center">
            <div className="absolute inset-0 z-0 bg-cover bg-center opacity-20" data-alt="Abstract blue geometric space patterns" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuC4PkF7a7yGMezYs98RKrmWkcVSo-Bh-yM1IgVLyZpXkKoqdoxHiHUi6h-Yha6cbHxnwApd_j4qzgUKT2no05ooMF_XIH621PVa9JioN4jzBe1CeP-1x68dDiG_ZIozenNJD-Dxu3jPO6H42ITo2tR5F6vGGWb-Lkdu29gfFJQaeUdyxrn7y0EHcY_uarY71wQccktwySuz6GFGBHbJUnt-NLL1Vt5Ay5qCKB3s5ZwrSSfZAEFxKz_9WnJDqTrMhImyrJ2A_xvAAKw")' }}>
            </div>
            <div className="relative z-10 mx-auto max-w-2xl">
              <h2 className="text-4xl font-black uppercase text-white sm:text-5xl">Join the <span className="text-primary">Pack</span></h2>
              <p className="mt-6 text-lg text-slate-300">Don't miss a single goal this season. Subscriptions include limited edition merchandise and access to the VIP Echo Base lounge.</p>
              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <button className="w-full rounded-xl bg-primary px-10 py-5 text-xl font-black uppercase tracking-widest text-background-dark transition-all hover:scale-105 active:scale-95 sm:w-auto">
                  Subscribe Now
                </button>
                <p className="text-sm font-bold uppercase tracking-widest text-slate-400">Starting at 500 Credits/mo</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="border-t border-white/10 bg-background-dark py-12 px-6 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-10 md:flex-row md:items-center">
            <div>
              <div className="flex items-center gap-3">
                <img src="/hoth-wampas-logo.png" alt="Hoth Wampas Logo" className="h-16 w-auto mix-blend-screen drop-shadow-xl" />
                <span className="text-2xl font-bold uppercase text-white">Hoth Wampas FC</span>
              </div>
              <p className="mt-2 text-sm text-slate-500">Official Soccer Club of the Hoth System.</p>
            </div>
            <div className="flex gap-8">
              <a className="text-slate-400 hover:text-primary transition-colors" href="#"><span className="material-symbols-outlined">public</span></a>
              <a className="text-slate-400 hover:text-primary transition-colors" href="#"><span className="material-symbols-outlined">alternate_email</span></a>
              <a className="text-slate-400 hover:text-primary transition-colors" href="#"><span className="material-symbols-outlined">share</span></a>
            </div>
          </div>
          <div className="mt-12 flex flex-col justify-between border-t border-white/5 pt-8 text-xs font-medium uppercase tracking-widest text-slate-600 md:flex-row">
            <p>&copy; {new Date().getFullYear()} Hoth Wampas SC. All Galactic Rights Reserved.</p>
            <div className="mt-4 flex gap-6 md:mt-0">
              <a className="hover:text-slate-300" href="#">Privacy Policy</a>
              <a className="hover:text-slate-300" href="#">Terms of Combat</a>
              <a className="hover:text-slate-300" href="#">Stadium Rules</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
