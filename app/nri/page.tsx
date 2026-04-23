"use client";

import React from "react";
import { Globe, Plane, ShieldCheck, Video, Scale, MapPin, ArrowRight, CheckCircle2, Languages, Building2, Gavel, Sparkles, Clock, CreditCard } from "lucide-react";
import Link from 'next/link';
import { motion } from "framer-motion";

export default function NRIPage() {
  const nriBenefits = [
    {
      title: "Zero Travel Required",
      desc: "Handle your entire divorce case via Video Conferencing and Special Power of Attorney (SPA). No need to fly to India for hearings.",
      icon: <Plane className="h-6 w-6 text-indigo-600 rotate-45" />
    },
    {
      title: "Global Asset Strategy",
      desc: "Expert division of properties and assets located in both India and your country of residence (USA, UK, Canada, UAE, etc.).",
      icon: <Globe className="h-6 w-6 text-indigo-600" />
    },
    {
      title: "Cross-Border Custody",
      desc: "Navigating complex international child custody laws, visitation rights, and passport restrictions.",
      icon: <ShieldCheck className="h-6 w-6 text-indigo-600" />
    },
    {
      title: "Embassy Coordination",
      desc: "Assistance with document attestation and notarization through Indian Embassies and Consulates worldwide.",
      icon: <Building2 className="h-6 w-6 text-indigo-600" />
    }
  ];

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      <main>
        {/* --- GLOBAL HERO SECTION --- */}
        <section className="relative overflow-hidden bg-slate-900 pt-24 pb-32 px-6 text-center text-white">
          <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
            <div className="absolute top-20 left-10"><Globe size={300} className="text-indigo-500 animate-[spin_60s_linear_infinite]" /></div>
          </div>

          <div className="mx-auto max-w-4xl relative z-10">
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full bg-indigo-500/20 px-4 py-2 text-xs font-bold uppercase tracking-widest text-indigo-400 border border-indigo-500/30"
            >
              <Sparkles className="h-3.5 w-3.5" /> Premium Cross-Border Legal Support
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mb-8 text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.1]"
            >
              Indian Divorce. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-blue-400">Global Expertise.</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mb-12 text-xl text-slate-400 max-w-2xl mx-auto"
            >
              End-to-end remote legal management for NRIs. We handle the Indian courts while you manage your global career and life.
            </motion.p>
          </div>
        </section>

        {/* --- PREMIUM PRICING SECTION --- */}
        <section className="py-24 px-6 -mt-16 relative z-20">
          <div className="mx-auto max-w-5xl grid md:grid-cols-2 gap-8">
             {/* Standard Tier */}
             <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-xl flex flex-col">
                <div className="mb-6">
                   <h3 className="text-xl font-bold mb-2">Standard Consultation</h3>
                   <p className="text-slate-500 text-sm">Best for local residents or initial inquiries.</p>
                </div>
                <div className="mb-8">
                   <span className="text-4xl font-black">₹999</span>
                   <span className="text-slate-400 text-sm ml-2">/ session</span>
                </div>
                <ul className="space-y-4 mb-10 flex-1">
                   <li className="flex items-center gap-3 text-sm text-slate-600"><CheckCircle2 className="h-4 w-4 text-emerald-500" /> 30-min Call with Advocate</li>
                   <li className="flex items-center gap-3 text-sm text-slate-600"><CheckCircle2 className="h-4 w-4 text-emerald-500" /> Basic Procedural Guidance</li>
                   <li className="flex items-center gap-3 text-sm text-slate-600"><CheckCircle2 className="h-4 w-4 text-emerald-500" /> Delhi NCR District Courts</li>
                </ul>
                <Link href="/book" className="w-full py-4 text-center rounded-2xl border border-slate-200 font-bold hover:bg-slate-50 transition-all">Book Standard</Link>
             </div>

             {/* NRI ELITE Tier */}
             <div className="bg-indigo-600 p-10 rounded-[2.5rem] text-white shadow-[0_30px_60px_rgba(79,70,229,0.3)] flex flex-col relative overflow-hidden">
                <div className="absolute top-0 right-0 p-6 opacity-20"><Globe size={120} /></div>
                <div className="mb-6 relative z-10">
                   <div className="inline-block bg-white/20 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest mb-3">Recommended for Abroad</div>
                   <h3 className="text-xl font-bold mb-2">Global Strategy Session</h3>
                   <p className="text-indigo-100 text-sm">For complex NRI cases & remote coordination.</p>
                </div>
                <div className="mb-8 relative z-10">
                   <span className="text-4xl font-black">₹4,999</span>
                   <span className="text-indigo-200 text-sm ml-2">/ premium session</span>
                </div>
                <ul className="space-y-4 mb-10 flex-1 relative z-10">
                   <li className="flex items-center gap-3 text-sm text-indigo-50"><CheckCircle2 className="h-4 w-4 text-indigo-300" /> 60-min Specialized Video Call</li>
                   <li className="flex items-center gap-3 text-sm text-indigo-50"><CheckCircle2 className="h-4 w-4 text-indigo-300" /> Cross-Border Asset Analysis</li>
                   <li className="flex items-center gap-3 text-sm text-indigo-50"><CheckCircle2 className="h-4 w-4 text-indigo-300" /> SPA (Power of Attorney) Draft</li>
                   <li className="flex items-center gap-3 text-sm text-indigo-50"><CheckCircle2 className="h-4 w-4 text-indigo-300" /> Timezone-Flexible Scheduling</li>
                   <li className="flex items-center gap-3 text-sm text-indigo-50"><CheckCircle2 className="h-4 w-4 text-indigo-300" /> Supreme & High Court Strategy</li>
                </ul>
                <Link href="/book" className="w-full py-4 text-center rounded-2xl bg-white text-indigo-600 font-black hover:shadow-2xl transition-all relative z-10">Book Global Strategy</Link>
             </div>
          </div>
        </section>

        {/* --- NO TRAVEL PROCESS --- */}
        <section className="py-24 px-6 bg-white">
          <div className="mx-auto max-w-5xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="relative">
                <div className="aspect-video rounded-3xl bg-slate-900 p-8 overflow-hidden shadow-2xl">
                    <div className="absolute inset-0 bg-indigo-600/20"></div>
                    <Video className="h-16 w-16 text-indigo-400 mb-4 relative z-10" />
                    <h3 className="text-2xl font-bold text-white relative z-10">Digital First Advocacy</h3>
                    <p className="text-slate-300 mt-4 relative z-10">We coordinate with the Family Court (Saket, Dwarka, etc.) to ensure your presence is recorded via VC, saving you thousands in airfare and weeks of travel time.</p>
                </div>
              </div>
              <div>
                <h2 className="text-4xl font-extrabold mb-6 leading-tight">Mastering the <span className="text-indigo-600">SPA</span> (Power of Attorney) Process.</h2>
                <ul className="space-y-4 text-slate-600">
                  <li className="flex items-start gap-3"><CheckCircle2 className="h-5 w-5 text-indigo-600 mt-1" /> Custom SPA drafting for Indian Courts.</li>
                  <li className="flex items-start gap-3"><CheckCircle2 className="h-5 w-5 text-indigo-600 mt-1" /> Coordination with Indian Embassies globally.</li>
                  <li className="flex items-start gap-3"><CheckCircle2 className="h-5 w-5 text-indigo-600 mt-1" /> Official filings through designated proxy.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* --- GLOBAL REACH --- */}
        <section className="py-24 px-6 bg-slate-900 text-white text-center">
          <div className="mx-auto max-w-4xl">
             <h2 className="text-4xl font-extrabold mb-8 uppercase tracking-tighter">Elite Legal Network</h2>
             <p className="text-indigo-300 font-bold mb-12">Handling Multi-Million Dollar Settlements for Clients in:</p>
             <div className="flex flex-wrap justify-center gap-4">
                {["San Francisco", "London", "Toronto", "Dubai", "Singapore", "Sydney"].map(city => (
                  <span key={city} className="px-6 py-3 rounded-xl border border-white/10 bg-white/5 text-sm font-bold uppercase tracking-widest">{city}</span>
                ))}
             </div>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t py-12 text-center text-[10px] text-slate-400 uppercase tracking-widest">
         DelhiDivorce.ai Global Elite • Secure Multi-Currency Payments Accepted
      </footer>
    </div>
  );
}
