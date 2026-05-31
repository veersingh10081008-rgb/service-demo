'use client';
import { useState } from 'react';
import { Phone, CheckCircle, Clock, MapPin, Calculator, ArrowRight } from 'lucide-react';

export default function LandingPage() {
  // --- LOGIC ENGINE (The "Brain") ---
  const [service, setService] = useState('leak');
  const [urgency, setUrgency] = useState('normal');
  const [showQuote, setShowQuote] = useState(false);

  // Dynamic Price Calculator
  const getPrice = () => {
    let base = 150;
    if (service === 'pipe') base = 350;
    if (service === 'heater') base = 800;
    if (urgency === 'emergency') base = base * 1.5;
    return base;
  };

  return (
    <main className="min-h-screen bg-slate-50 font-sans">

      {/* 1. HERO SECTION: The Trust Builder */}
      <header className="bg-blue-900 text-white p-6 shadow-xl">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold tracking-tighter">TEXAS<span className="text-blue-400">PLUMBING</span></h1>
          <a href="#book" className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-full font-bold transition-all flex items-center gap-2">
            <Phone size={18} /> (214) 418-4964
          </a>
        </div>
      </header>

      <div className="max-w-4xl mx-auto mt-10 grid md:grid-cols-2 gap-10 p-6">

        {/* 2. THE PITCH: Why choose us? */}
        <div className="space-y-6">
          <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-md text-sm font-bold">
            ⚡ Available for Emergency Service
          </span>
          <h2 className="text-5xl font-extrabold text-slate-900 leading-tight">
            Stop the leak.<br />Before it floods.
          </h2>
          <p className="text-slate-600 text-lg">
            Rated #1 in Texas. We arrive in under 60 minutes. Don&apos;t let a small drip turn into a $5,000 repair job.
          </p>

          <ul className="space-y-3 mt-4">
            <li className="flex items-center gap-3 text-slate-700">
              <CheckCircle className="text-green-500" /> Licensed & Insured
            </li>
            <li className="flex items-center gap-3 text-slate-700">
              <CheckCircle className="text-green-500" /> Upfront Pricing (No Surprises)
            </li>
            <li className="flex items-center gap-3 text-slate-700">
              <CheckCircle className="text-green-500" /> 5-Star Rated on Google
            </li>
          </ul>
        </div>

        {/* 3. THE LOGIC WIDGET: The "Hook" */}
        <div className="bg-white p-8 rounded-2xl shadow-2xl border border-slate-200">
          <div className="flex items-center gap-2 mb-6">
            <Calculator className="text-blue-600" />
            <h3 className="text-xl font-bold text-slate-800">Instant Quote Engine</h3>
          </div>

          <div className="space-y-4">
            {/* Input 1 */}
            <div>
              <label className="block text-sm font-bold text-slate-500 mb-1">What is the issue?</label>
              <select
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full p-3 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:ring-2 focus:ring-blue-500 outline-none"
              >
                <option value="leak">💧 Water Leak / Drip</option>
                <option value="pipe">🔧 Burst Pipe</option>
                <option value="heater">🔥 Water Heater Fail</option>
              </select>
            </div>

            {/* Input 2 */}
            <div>
              <label className="block text-sm font-bold text-slate-500 mb-1">Urgency Level?</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setUrgency('normal')}
                  className={`p-3 rounded-lg border font-bold text-slate-700 ${urgency === 'normal' ? 'bg-blue-50 border-blue-500 ring-2 ring-blue-500' : 'border-slate-200'}`}
                >
                  Standard
                </button>
                <button
                  onClick={() => setUrgency('emergency')}
                  className={`p-3 rounded-lg border font-bold text-slate-700 ${urgency === 'emergency' ? 'bg-red-50 border-red-500 ring-2 ring-red-500 text-red-600' : 'border-slate-200'}`}
                >
                  Emergency
                </button>
              </div>
            </div>

            {/* Result */}
            <div className="bg-slate-900 text-white p-4 rounded-xl mt-6 text-center">
              <p className="text-slate-400 text-sm mb-1">Estimated Cost</p>
              <p className="text-4xl font-bold">${getPrice()}</p>
            </div>

            <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl text-lg shadow-lg shadow-blue-600/30 transition-all active:scale-95 flex justify-center items-center gap-2">
              Book This Price Now <ArrowRight size={20} />
            </button>

            <p className="text-xs text-center text-slate-400 mt-2">
              🔒 No payment required until job is done.
            </p>
          </div>
        </div>

      </div>
    </main>
  );
}
