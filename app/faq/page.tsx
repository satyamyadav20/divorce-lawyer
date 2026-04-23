"use client";

import React, { useState } from "react";
import { Search, ChevronRight, ChevronDown, MessageCircle, HeartCrack, Scale, Users, Clock, ShieldAlert, Globe } from "lucide-react";
import Link from 'next/link';
import { motion, AnimatePresence } from "framer-motion";
import { faqData } from "@/lib/faq-data";

export default function FAQPage() {
  const [activeSegment, setActiveSegment] = useState("nri-services");
  const [searchQuery, setSearchQuery] = useState("");
  const [openItems, setOpenItems] = useState<number[]>([]);

  const toggleItem = (idx: number) => {
    setOpenItems(prev => prev.includes(idx) ? prev.filter(i => i !== idx) : [...prev, idx]);
  };

  const segmentData = faqData[activeSegment as keyof typeof faqData];
  
  const currentQuestions = segmentData.questions.filter(item => 
    item.q.toLowerCase().includes(searchQuery.toLowerCase()) || 
    item.a.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const styleMap: Record<string, { color: string, bg: string, icon: React.ReactNode }> = {
    "nri-services": { color: "text-indigo-600", bg: "bg-indigo-50", icon: <Globe className="h-6 w-6" /> },
    "mutual-consent": { color: "text-rose-600", bg: "bg-rose-50", icon: <HeartCrack className="h-6 w-6" /> },
    "maintenance": { color: "text-blue-600", bg: "bg-blue-50", icon: <Scale className="h-6 w-6" /> },
    "custody": { color: "text-emerald-600", bg: "bg-emerald-50", icon: <Users className="h-6 w-6" /> },
    "procedures": { color: "text-amber-600", bg: "bg-amber-50", icon: <Clock className="h-6 w-6" /> },
    "domestic-violence": { color: "text-rose-700", bg: "bg-rose-50", icon: <ShieldAlert className="h-6 w-6" /> }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <header className="bg-slate-900 py-16 text-center text-white px-6">
        <h1 className="text-4xl font-extrabold mb-4">Legal Knowledge Base</h1>
        <p className="text-slate-400 max-w-2xl mx-auto">Access verified legal answers for Delhi NCR & NRI Marital Law.</p>
        
        <div className="mt-8 max-w-xl mx-auto relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-500" />
          <input 
            type="text"
            placeholder="Search questions (e.g. 'nri', 'video call', 'passport')..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-2xl bg-white/10 border border-white/20 py-4 pl-12 pr-4 text-white outline-none focus:bg-white/20 transition-all placeholder:text-slate-500"
          />
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-12 flex flex-col lg:flex-row gap-8">
        <aside className="lg:w-1/3 space-y-2">
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 px-2">Segments</h2>
          {Object.entries(faqData).map(([key, data]) => (
            <button
              key={key}
              onClick={() => { setActiveSegment(key); setOpenItems([]); }}
              className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all border ${
                activeSegment === key 
                  ? "bg-white border-blue-200 shadow-md translate-x-1" 
                  : "bg-transparent border-transparent hover:bg-slate-100 text-slate-500"
              }`}
            >
              <div className={`p-2 rounded-lg ${activeSegment === key ? styleMap[key].bg + " " + styleMap[key].color : "bg-slate-200"}`}>
                {styleMap[key].icon}
              </div>
              <span className={`font-bold text-sm ${activeSegment === key ? "text-slate-900" : ""}`}>
                {data.title}
              </span>
              {activeSegment === key && <ChevronRight className="ml-auto h-4 w-4 text-blue-600" />}
            </button>
          ))}
        </aside>

        <section className="lg:w-2/3">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <span className={styleMap[activeSegment].color}>
                {segmentData.title}
              </span>
            </h2>
          </div>

          <div className="space-y-3">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSegment}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-3"
              >
                {currentQuestions.map((item, idx) => (
                  <div key={idx} className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                    <button 
                      onClick={() => toggleItem(idx)}
                      className="w-full flex items-center justify-between p-5 text-left hover:bg-slate-50 transition-colors"
                    >
                      <span className="font-bold text-slate-800 pr-4">{item.q}</span>
                      {openItems.includes(idx) ? <ChevronDown className="h-5 w-5 text-blue-600 shrink-0" /> : <ChevronRight className="h-5 w-5 text-slate-300 shrink-0" />}
                    </button>
                    {openItems.includes(idx) && (
                      <div className="px-5 pb-5 pt-0 text-slate-600 text-sm leading-relaxed border-t border-slate-50 animate-in fade-in slide-in-from-top-2">
                        {item.a}
                      </div>
                    )}
                  </div>
                ))}
                {currentQuestions.length === 0 && (
                  <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-200">
                    <p className="text-slate-400">No questions found matching your search.</p>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-12 p-8 rounded-3xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl shadow-blue-100">
            <div className="text-center md:text-left">
              <h3 className="text-xl font-bold mb-2">Are you an NRI needing help?</h3>
              <p className="text-blue-100 text-sm">Our lawyers specialize in international marital laws and video hearings.</p>
            </div>
            <Link href="/" className="flex items-center gap-2 bg-white text-blue-900 px-6 py-3 rounded-full font-bold hover:scale-105 transition-transform">
              <MessageCircle className="h-5 w-5" /> Consult via Video Call
            </Link>
          </div>
        </section>
      </main>

      <footer className="mt-20 border-t bg-white py-12 px-6 text-center text-xs text-slate-400">
        © 2024 DelhiDivorce.ai | Global Legal Hub for NRIs.
      </footer>
    </div>
  );
}
