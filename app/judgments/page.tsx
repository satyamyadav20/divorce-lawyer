"use client";

import React from "react";
import { Scale, Gavel, CheckCircle2, ArrowRight, ShieldCheck, Zap, MessageCircle, Clock } from "lucide-react";
import Link from 'next/link';
import { motion } from "framer-motion";

const highValuePrecedents = [
  {
    title: "6-Month Period Waiver",
    case: "Amardeep Singh vs Harveen Kaur",
    benefit: "Get Divorce in Weeks, Not Months",
    description: "The Supreme Court ruled that the mandatory 6-month cooling-off period can be waived. If you have been living separately for 18 months, we can help you fast-track your mutual divorce.",
    icon: <Clock className="h-6 w-6 text-orange-500" />
  },
  {
    title: "Full Asset Disclosure",
    case: "Rajnesh vs Neha",
    benefit: "Fair Alimony & Child Support",
    description: "New guidelines mandate that both spouses must disclose all assets and income via affidavit. We ensure your spouse cannot hide income to avoid maintenance.",
    icon: <Scale className="h-6 w-6 text-blue-600" />
  },
  {
    title: "Right to Ancestral Property",
    case: "Vineeta Sharma vs Rakesh Sharma",
    benefit: "Secure Your Financial Future",
    description: "Daughters now have equal rights in ancestral property by birth. We use this precedent to ensure women get their fair share during family settlements.",
    icon: <ShieldCheck className="h-6 w-6 text-emerald-600" />
  }
];

export default function JudgmentsPage() {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-blue-100">
      <main>
        {/* --- AD HERO SECTION --- */}
        <section className="bg-slate-900 pt-16 pb-24 px-6 text-center text-white relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
             <div className="absolute top-10 left-10 rotate-12"><Gavel size={120} /></div>
             <div className="absolute bottom-10 right-10 -rotate-12"><Scale size={150} /></div>
          </div>

          <div className="mx-auto max-w-4xl relative z-10">
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full bg-blue-500/20 px-4 py-2 text-xs font-bold uppercase tracking-widest text-blue-400 border border-blue-500/30"
            >
              <Zap className="h-3.5 w-3.5" /> Google Ads Exclusive Strategy
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mb-8 text-4xl md:text-6xl font-extrabold tracking-tight leading-[1.1]"
            >
              Win Your Case with <br />
              <span className="text-blue-500">Supreme Court Precedents.</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mb-12 text-xl text-slate-400 max-w-2xl mx-auto"
            >
              Don't guess your legal rights. Use landmark SC rulings to fast-track your divorce and secure your financial future in Delhi NCR.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row justify-center gap-4"
            >
              <Link href="/book" className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-10 py-5 text-lg font-extrabold text-white shadow-[0_20px_40px_rgba(37,99,235,0.3)] hover:bg-blue-700 hover:-translate-y-1 transition-all">
                Book Consultation <ArrowRight className="h-5 w-5" />
              </Link>
              <Link href="/" className="flex items-center justify-center gap-2 rounded-xl bg-white/10 px-10 py-5 text-lg font-bold text-white border border-white/20 backdrop-blur-sm hover:bg-white/20 transition-all">
                Try Free AI Chat
              </Link>
            </motion.div>
          </div>
        </section>

        {/* --- AD CONVERSION FEATURES --- */}
        <section className="py-20 px-6 -mt-12">
          <div className="mx-auto max-w-6xl">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {highValuePrecedents.map((item, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-white rounded-3xl border border-slate-200 p-8 shadow-xl relative overflow-hidden group hover:border-blue-500 transition-all"
                >
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-50 group-hover:bg-blue-600 group-hover:text-white transition-all">
                    {item.icon}
                  </div>
                  <h3 className="text-sm font-bold text-blue-600 mb-1 uppercase tracking-widest">{item.case}</h3>
                  <h2 className="text-2xl font-extrabold text-slate-900 mb-3">{item.title}</h2>
                  <div className="inline-block mb-4 px-3 py-1 bg-emerald-50 text-emerald-700 text-xs font-bold rounded-lg uppercase tracking-wide">
                    Benefit: {item.benefit}
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed mb-6">
                    {item.description}
                  </p>
                  <Link href="/book" className="flex items-center gap-2 text-blue-600 font-bold text-sm hover:underline">
                    Get this strategy <ArrowRight className="h-4 w-4" />
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* --- SOCIAL PROOF / TRUST SECTION --- */}
        <section className="bg-slate-50 py-24 px-6 border-y">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-3xl font-extrabold mb-12">Why 500+ Clients chose DelhiDivorce.ai</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div>
                <div className="text-4xl font-black text-blue-600 mb-2">98%</div>
                <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">Success Rate</div>
              </div>
              <div>
                <div className="text-4xl font-black text-blue-600 mb-2">24h</div>
                <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">Lawyer Match</div>
              </div>
              <div>
                <div className="text-4xl font-black text-blue-600 mb-2">Elite</div>
                <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">Pricing Tiers</div>
              </div>
              <div>
                <div className="text-4xl font-black text-blue-600 mb-2">100%</div>
                <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">Confidential</div>
              </div>
            </div>
          </div>
        </section>

        {/* --- AD CONVERSION FOOTER --- */}
        <section className="py-24 px-6 text-center">
          <div className="mx-auto max-w-3xl">
            <div className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-blue-100 text-blue-600 mb-8 animate-bounce">
              <MessageCircle className="h-10 w-10" />
            </div>
            <h2 className="text-4xl font-extrabold mb-6">Don't delay your justice.</h2>
            <p className="text-xl text-slate-600 mb-10">Talk to a High Court Advocate today and get a personalized Roadmap for your case.</p>
            <Link href="/book" className="inline-flex items-center justify-center gap-3 rounded-2xl bg-slate-900 px-12 py-6 text-xl font-black text-white shadow-2xl hover:bg-blue-600 hover:-translate-y-1 transition-all">
              Book Strategy Call Now <ArrowRight className="h-6 w-6" />
            </Link>
            <p className="mt-6 text-sm font-medium text-slate-400 flex items-center justify-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-500" /> Trusted by users in Saket, Dwarka, CP & Noida
            </p>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t py-10 px-6 text-center text-[10px] text-slate-400 leading-relaxed uppercase tracking-widest">
        © 2024 DelhiDivorce.ai • Not a Law Firm • Legal Tech Platform • Private & Confidential
      </footer>
    </div>
  );
}
