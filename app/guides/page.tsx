"use client";

import React, { useState, useEffect } from "react";
import { BookOpen, ArrowRight, Clock, User, RefreshCw, ExternalLink, Newspaper, Zap, Globe, AlertCircle } from "lucide-react";
import Link from 'next/link';
import { motion, AnimatePresence } from "framer-motion";

// --- EXPANDED LOCAL STRATEGY GUIDES (Always Visible & 100% Reliable) ---
const LOCAL_GUIDES = [
  {
    slug: "mutual-consent-divorce-delhi",
    title: "Guide to Mutual Consent Divorce in Delhi",
    description: "Learn how to waive the 6-month period in Saket & Dwarka courts.",
    category: "Strategic Guide",
    date: "May 15, 2024",
    readTime: "12 min",
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=800"
  },
  {
    slug: "nri-remote-filing-india",
    title: "NRI Remote Filing: The Complete Roadmap",
    description: "How to handle your case from USA/UK without traveling to India.",
    category: "NRI Special",
    date: "June 01, 2024",
    readTime: "15 min",
    image: "https://images.unsplash.com/photo-1436450412740-6b988f486c6b?auto=format&fit=crop&q=80&w=800"
  },
  {
    slug: "alimony-calculation-guide",
    title: "How Alimony is Calculated in Delhi NCR",
    description: "A deep dive into maintenance laws and asset disclosure affidavits.",
    category: "Financial",
    date: "June 05, 2024",
    readTime: "14 min",
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=800"
  },
  {
    slug: "child-custody-rights-delhi",
    title: "Child Custody Rights for Mothers and Fathers",
    description: "Understanding visitation rights and the best interest of the child.",
    category: "Child Custody",
    date: "June 10, 2024",
    readTime: "16 min",
    image: "https://images.unsplash.com/photo-1505685296765-3a2736de412f?auto=format&fit=crop&q=80&w=800"
  },
  {
    slug: "498a-false-allegations-defense",
    title: "Defending Against False 498A Allegations",
    description: "Crucial roadmap for husbands facing misuse of dowry harassment laws.",
    category: "Legal Defense",
    date: "June 12, 2024",
    readTime: "18 min",
    image: "https://images.unsplash.com/photo-1589994160839-163cd2b5ca94?auto=format&fit=crop&q=80&w=800"
  },
  {
    slug: "supreme-court-transfer-petitions",
    title: "Moving Cases with SC Transfer Petitions",
    description: "How to move your case from one state to another for safety and convenience.",
    category: "Supreme Court",
    date: "June 15, 2024",
    readTime: "10 min",
    image: "https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&q=80&w=800"
  }
];

export default function GuidesPage() {
  const [news, setNews] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [apiActive, setApiActive] = useState(false);

  useEffect(() => {
    const fetchLatestNews = async () => {
      setIsLoading(true);
      try {
        const RSS_FEED = "https://www.livelaw.in/rss/all";
        const API_URL = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(RSS_FEED)}`;
        
        const response = await fetch(API_URL);
        const data = await response.json();
        
        if (data.status === "ok") {
          setNews(data.items.slice(0, 6));
          setApiActive(true);
        }
      } catch (error) {
        console.error("News API Error:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchLatestNews();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* --- HERO --- */}
      <header className="bg-slate-900 pt-24 pb-20 text-white px-6 text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
        <div className="mx-auto max-w-4xl relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-black mb-6"
          >
            Legal <span className="text-blue-500">Intelligence.</span>
          </motion.h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Curated strategy guides and automated legal updates. Everything you need to navigate family law in Delhi NCR.
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 pb-24">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 -mt-10 relative z-20">
          
          {/* LOCAL GUIDES (ALWAYS LOAD INSTANTLY) */}
          {LOCAL_GUIDES.map((guide, idx) => (
            <Link href={`/guides/${guide.slug}`} key={guide.slug} className="group">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="bg-white rounded-[2.5rem] border border-slate-200 overflow-hidden shadow-xl hover:shadow-2xl hover:border-blue-500 transition-all h-full flex flex-col"
              >
                <div className="h-52 overflow-hidden relative">
                   <img src={guide.image} className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700" alt="Guide" />
                   <div className="absolute top-6 left-6 bg-blue-600 text-white px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg">Expert Roadmap</div>
                </div>
                <div className="p-10 flex flex-col flex-1">
                   <div className="flex items-center gap-3 text-[10px] font-bold text-slate-400 mb-5 uppercase tracking-tighter">
                      <Clock size={14} className="text-blue-500" /> {guide.readTime} Strategy Session
                   </div>
                   <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-blue-600 transition-colors leading-tight">
                      {guide.title}
                   </h3>
                   <p className="text-sm text-slate-500 leading-relaxed line-clamp-3 mb-8">
                      {guide.description}
                   </p>
                   <div className="mt-auto pt-6 border-t border-slate-50 flex items-center justify-between text-blue-600 font-bold text-sm">
                      Read Strategy <ArrowRight size={18} />
                   </div>
                </div>
              </motion.div>
            </Link>
          ))}

          {/* DYNAMIC NEWS (LOADS IF API IS AVAILABLE) */}
          {apiActive && news.map((item, idx) => (
            <a href={item.link} key={item.link} target="_blank" rel="noopener noreferrer" className="group">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
                className="bg-slate-900 rounded-[2.5rem] border border-slate-800 overflow-hidden shadow-xl hover:shadow-2xl hover:border-emerald-500 transition-all h-full flex flex-col text-white"
              >
                <div className="h-52 bg-slate-800 relative overflow-hidden">
                   <img 
                      src={item.thumbnail || "https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&q=80&w=800"} 
                      className="w-full h-full object-cover opacity-40 group-hover:opacity-100 transition-all duration-700"
                      alt="News"
                   />
                   <div className="absolute top-6 left-6 bg-emerald-500 text-white px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg animate-pulse">Live Update</div>
                </div>
                <div className="p-10 flex flex-col flex-1">
                   <div className="flex items-center gap-3 text-[10px] font-bold text-slate-500 mb-5 uppercase tracking-widest">
                      <RefreshCw size={14} className="text-emerald-500" /> Latest from Supreme Court
                   </div>
                   <h3 className="text-xl font-bold text-white mb-6 leading-tight group-hover:text-emerald-400 transition-colors line-clamp-3">
                      {item.title}
                   </h3>
                   <div className="mt-auto pt-6 border-t border-slate-800 flex items-center justify-between text-slate-500 group-hover:text-emerald-400 font-bold text-xs uppercase tracking-widest transition-all">
                      Read full article <ExternalLink size={16} />
                   </div>
                </div>
              </motion.div>
            </a>
          ))}
        </div>

        {/* --- NO NEWS FALLBACK (Clean Design) --- */}
        {!isLoading && !apiActive && (
          <div className="mt-12 p-8 bg-blue-50 border border-blue-100 rounded-3xl text-center">
             <p className="text-sm font-bold text-blue-600 uppercase tracking-widest">More strategy guides being added daily by our experts.</p>
          </div>
        )}

        {/* --- CONVERSION FOOTER --- */}
        <div className="mt-24 p-16 rounded-[4rem] bg-gradient-to-br from-blue-600 to-indigo-800 text-white text-center shadow-2xl relative overflow-hidden">
           <div className="absolute top-0 left-0 w-full h-full bg-slate-900/10 pointer-events-none"></div>
           <h2 className="text-4xl md:text-5xl font-black mb-8 leading-tight">Your Roadmap to <br/>Justice Starts Here.</h2>
           <p className="text-blue-100 mb-12 max-w-2xl mx-auto text-xl font-light">Join 500+ families who successfully resolved their cases using our expert-vetted legal network in Delhi NCR.</p>
           <Link href="/book" className="inline-flex items-center gap-3 bg-white text-blue-700 px-12 py-6 rounded-[2rem] font-black hover:scale-105 transition-transform shadow-2xl text-lg">
              Book Strategy Session ₹999 <ArrowRight size={24} />
           </Link>
        </div>
      </main>

      <footer className="mt-20 border-t bg-white py-16 px-6 text-center">
         <div className="max-w-4xl mx-auto">
            <p className="text-xs text-slate-400 uppercase tracking-[0.2em] mb-8">DelhiDivorce.ai | Premium Legal Technology Partner</p>
            <div className="h-px w-20 bg-slate-100 mx-auto mb-8"></div>
            <p className="text-[10px] text-slate-300 leading-relaxed max-w-2xl mx-auto uppercase">
               Serving all major jurisdictions: Saket, Dwarka, Rohini, Patiala House, Tis Hazari, Karkardooma, High Court, Supreme Court, Surajpur, Noida, Gurugram.
            </p>
         </div>
      </footer>
    </div>
  );
}
