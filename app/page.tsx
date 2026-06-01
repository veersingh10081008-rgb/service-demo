'use client';
import { useState, useEffect, ReactNode } from 'react';
import {
  Phone, CheckCircle, Clock, ArrowRight,
  Menu, X, Star, Shield, Wrench, Droplet, Flame, PenTool
} from 'lucide-react';

export default function EnterprisePage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Scroll Listener for Sticky Nav
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <main className="min-h-screen bg-white font-sans text-slate-900">

      {/* 1. TOP BAR (Urgency) */}
      <div className="bg-blue-900 text-white text-xs md:text-sm py-2 text-center font-bold tracking-wide">
        🚨 EMERGENCY RESPONSE TEAMS AVAILABLE: <span className="text-yellow-400">02 TECHNICIANS ON STANDBY</span>
      </div>

      {/* 2. STICKY NAVBAR */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-lg py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Wrench className="text-white w-6 h-6" />
            </div>
            <span className={`text-2xl font-black tracking-tighter ${scrolled ? 'text-slate-900' : 'text-slate-900 md:text-white'}`}>
              TEXAS<span className="text-blue-500">PRO</span>
            </span>
          </div>

          {/* Desktop Menu */}
          <div className={`hidden md:flex items-center gap-8 font-bold ${scrolled ? 'text-slate-600' : 'text-slate-200'}`}>
            <a href="#services" className="hover:text-blue-500 transition-colors">Services</a>
            <a href="#reviews" className="hover:text-blue-500 transition-colors">Reviews</a>
            <a href="#faq" className="hover:text-blue-500 transition-colors">FAQ</a>
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-full font-bold shadow-lg shadow-orange-500/30 flex items-center gap-2 transition-all hover:scale-105">
              <Phone size={18} /> (214) 418-4964
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-slate-800">
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t p-6 space-y-4 shadow-xl">
            <a href="#services" className="block text-lg font-bold text-slate-700" onClick={() => setIsMenuOpen(false)}>Services</a>
            <a href="#reviews" className="block text-lg font-bold text-slate-700" onClick={() => setIsMenuOpen(false)}>Reviews</a>
            <button className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold flex justify-center gap-2">
              <Phone /> Call Now
            </button>
          </div>
        )}
      </nav>

      {/* 3. HERO SECTION */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 bg-slate-50 overflow-hidden">
        {/* Background Blob */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-100/50 rounded-bl-[100px] -z-10 hidden md:block"></div>

        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full font-bold text-sm">
              <Star className="w-4 h-4 fill-blue-700" /> Rated #1 in Dallas Metro
            </div>
            <h1 className="text-5xl md:text-7xl font-black leading-[1.1] text-slate-900">
              Plumbing Done <br /><span className="text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-cyan-400">Right. The First Time.</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-600 max-w-lg leading-relaxed">
              Don&apos;t let a $100 leak turn into a $10,000 disaster. We arrive in under 60 minutes, or the service call is free.
            </p>
            <div className="flex flex-col md:flex-row gap-4">
              <a href="#quote" className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-xl shadow-blue-600/20 hover:bg-blue-700 transition-all text-center">
                Get Instant Quote
              </a>
              <div className="flex items-center justify-center gap-4 px-6 py-4 bg-white border border-slate-200 rounded-xl">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full bg-slate-200 border-2 border-white flex items-center justify-center text-xs font-bold text-slate-500">User</div>
                  ))}
                </div>
                <div className="text-sm font-bold text-slate-600">
                  <span className="text-blue-600">4.9/5</span> from 1,200+ Reviews
                </div>
              </div>
            </div>
          </div>

          {/* QUOTE ENGINE (Right Side) */}
          <div id="quote" className="relative">
            <QuoteWidget />
          </div>
        </div>
      </section>

      {/* 4. TRUST STATS */}
      <section className="bg-slate-900 py-12">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <Stat number="15k+" label="Jobs Completed" />
          <Stat number="24/7" label="Emergency Service" />
          <Stat number="350+" label="5-Star Reviews" />
          <Stat number="100%" label="Satisfaction Guarantee" />
        </div>
      </section>

      {/* 5. SERVICES GRID */}
      <section id="services" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4">Complete Home Protection</h2>
            <p className="text-slate-600 text-lg">We don&apos;t just fix pipes; we engineer solutions that last for decades.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <ServiceCard
              icon={<Droplet className="w-8 h-8 text-blue-500" />}
              title="Leak Detection"
              desc="Advanced sonar tech to find hidden leaks behind walls without tearing them down."
            />
            <ServiceCard
              icon={<Flame className="w-8 h-8 text-orange-500" />}
              title="Water Heaters"
              desc="Repair, installation, and maintenance for tankless and standard units."
            />
            <ServiceCard
              icon={<PenTool className="w-8 h-8 text-green-500" />}
              title="Drain Cleaning"
              desc="High-pressure hydro jetting to clear the toughest clogs instantly."
            />
            <ServiceCard
              icon={<Shield className="w-8 h-8 text-purple-500" />}
              title="Pipe Repair"
              desc="Trenchless pipe repair that saves your lawn and driveway."
            />
            <ServiceCard
              icon={<CheckCircle className="w-8 h-8 text-teal-500" />}
              title="Inspections"
              desc="Annual safety checks to prevent emergencies before they happen."
            />
            <ServiceCard
              icon={<Clock className="w-8 h-8 text-red-500" />}
              title="Emergency"
              desc="24/7 rapid response teams ready to roll in 60 minutes."
            />
          </div>
        </div>
      </section>

      {/* 6. FOOTER */}
      <footer className="bg-slate-50 border-t border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <span className="text-2xl font-black text-slate-900">TEXAS<span className="text-blue-600">PRO</span></span>
            <p className="text-slate-500 mt-2">© 2026 All Rights Reserved.</p>
          </div>
          <div className="flex gap-6 text-slate-600 font-bold">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Sitemap</a>
          </div>
        </div>
      </footer>

    </main>
  );
}

// --- SUB-COMPONENTS (To keep code clean) ---

function QuoteWidget() {
  const [service, setService] = useState('leak');
  const [urgency, setUrgency] = useState('normal');
  const [showQuote,
    setShowQuote] = useState(false);
  const getPrice = () => {
    let base = 150;
    if (service === 'pipe') base = 350;
    if (service === 'heater') base = 800;
    if (urgency === 'emergency') base = base * 1.5;
    return base;
  };

  return (
    <div className="bg-white p-8 rounded-3xl shadow-2xl border border-slate-100 relative z-10">
      <div className="absolute -top-4 -right-4 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full animate-pulse">
        HIGH DEMAND
      </div>
      <h3 className="text-2xl font-black text-slate-800 mb-6">Get Your Quote</h3>

      <div className="space-y-5">
        <div>
          <label className="block text-sm font-bold text-slate-500 mb-2">Service Needed</label>
          <select
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl font-semibold text-slate-900 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
          >
            <option value="leak">💧 Water Leak / Drip</option>
            <option value="pipe">🔧 Burst Pipe Repair</option>
            <option value="heater">🔥 Water Heater Issue</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-bold text-slate-500 mb-2">Urgency</label>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => setUrgency('normal')}
              className={`p-3 rounded-xl border-2 font-bold transition-all ${urgency === 'normal' ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-slate-100 text-slate-500 hover:border-slate-300'}`}
            >
              Standard
            </button>
            <button
              onClick={() => setUrgency('emergency')}
              className={`p-3 rounded-xl border-2 font-bold transition-all ${urgency === 'emergency' ? 'border-red-500 bg-red-50 text-red-700' : 'border-slate-100 text-slate-500 hover:border-slate-300'}`}
            >
              Emergency
            </button>
          </div>
        </div>

        <div className="bg-slate-900 text-white p-6 rounded-2xl flex justify-between items-center mt-4">
          <div>
            <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">Estimated Cost</p>
            <p className="text-3xl font-black">${getPrice()}</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-green-400 font-bold">AVAILABLE TODAY</p>
          </div>
        </div>

        <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl text-lg shadow-lg shadow-blue-600/30 transition-transform active:scale-95 flex justify-center items-center gap-2">
          Book Appointment <ArrowRight size={20} />
        </button>
      </div>
    </div>
  );
}

function Stat({ number, label }: { number: string, label: string }) {
  return (
    <div>
      <p className="text-4xl md:text-5xl font-black text-white mb-2">{number}</p>
      <p className="text-blue-400 font-bold uppercase tracking-widest text-xs">{label}</p>
    </div>
  );
}

function ServiceCard({ icon, title, desc }: { icon: ReactNode, title: string, desc: string }) {
  return (
    <div className="group p-8 rounded-3xl border border-slate-100 hover:border-blue-200 hover:shadow-xl transition-all duration-300 bg-white">
      <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-50 transition-colors">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-slate-900 mb-3">{title}</h3>
      <p className="text-slate-500 leading-relaxed">{desc}</p>
    </div>
  );
}
