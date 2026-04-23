"use client";

import React, { useState, useEffect, useRef } from "react";
import { MessageCircle, Shield, Scale, MapPin, Send, Sparkles, CheckCircle2, ArrowRight, Gavel, Building2, Crown, Trophy, Landmark, Globe, Lock } from "lucide-react";
import Link from 'next/link';
import { motion, AnimatePresence } from "framer-motion";

// --- EXPANDED LOCATION DATA ---
const COURT_LOCATIONS = [
  { name: "Saket Court Complex", district: "South Delhi", type: "District Court" },
  { name: "Dwarka Court", district: "South West Delhi", type: "District Court" },
  { name: "Patiala House", district: "New Delhi", type: "District Court" },
  { name: "Rohini Court", district: "North West Delhi", type: "District Court" },
  { name: "Karkardooma Court", district: "East Delhi", type: "District Court" },
  { name: "Tis Hazari Court", district: "Central Delhi", type: "District Court" },
  { name: "Delhi High Court", district: "Shershah Road", type: "High Court" },
  { name: "Supreme Court of India", district: "Tilak Marg", type: "Supreme Court" },
  { name: "Surajpur Court", district: "Greater Noida", type: "District Court" },
  { name: "Gurugram Court", district: "Sector 15", type: "District Court" },
  { name: "Ghaziabad Court", district: "Raj Nagar", type: "District Court" },
  { name: "Faridabad Court", district: "Sector 12", type: "District Court" },
];

const INITIAL_AI_MESSAGE = {
  role: "assistant",
  content: "Namaste. I'm your Delhi Legal Assistant. I provide guidance for cases in the Supreme Court, Delhi High Court, and all District Courts (Saket, Dwarka, Surajpur, etc.). How can I help you today?",
};

export default function Home() {
  const [messages, setMessages] = useState([INITIAL_AI_MESSAGE]);
  const [input, setInput] = useState("");
  const [isPaywallActive, setIsPaywallActive] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isPaywallActive || isTyping) return;

    const userMsg = { role: "user", content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      const userMessageCount = messages.filter(m => m.role === "user").length + 1;
      
      if (userMessageCount >= 2) {
        setMessages(prev => [
          ...prev,
          {
            role: "assistant",
            content: "Your case involves specific legal nuances. We have senior advocates specialized for the Delhi High Court and Supreme Court. To get a precise strategy for your specific court (Saket, Surajpur, etc.), let's start a formal consultation.",
          },
        ]);
        setIsPaywallActive(true);
      } else {
        setMessages(prev => [
          ...prev,
          {
            role: "assistant",
            content: "I understand. Whether your case is in Saket, Dwarka, or the High Court, the procedures for Mutual Consent (13B) remain similar. Do you have a specific court where you intend to file?",
          },
        ]);
      }
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-blue-100">
      <main>
        {/* --- DYNAMIC HERO SECTION --- */}
        <section className="relative overflow-hidden px-6 pt-16 pb-12 md:pt-24 md:pb-20 text-center">
          <div className="absolute top-0 left-1/2 -z-10 h-[600px] w-[1000px] -translate-x-1/2 opacity-20 [background:radial-gradient(50%_50%_at_50%_50%,#3b82f6_0,rgba(255,255,255,0)_100%)]"></div>
          
          <div className="mx-auto max-w-4xl">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full bg-amber-50 px-4 py-2 text-xs font-bold uppercase tracking-widest text-amber-700 border border-amber-200 shadow-sm"
            >
              <Crown className="h-3.5 w-3.5" /> Supreme Court Specialization
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mb-6 text-5xl font-extrabold tracking-tight text-slate-900 md:text-7xl leading-[1.1]"
            >
              Expert Advocacy in the <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-amber-600">Supreme Court.</span>
            </motion.h1>
            <p className="mb-10 text-xl leading-relaxed text-slate-600 max-w-2xl mx-auto">
              From District Family Courts to the Apex Court of India. We handle SLPs, Transfer Petitions, and Global NRI Cases.
            </p>
          </div>

          {/* --- INTERACTIVE CHAT INTERFACE --- */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="mx-auto max-w-2xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_20px_50px_rgba(0,0,0,0.1)] relative"
          >
            <div className="flex items-center justify-between bg-slate-50/50 backdrop-blur-sm px-6 py-4 border-b text-left">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">D</div>
                  <div className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-green-500 border-2 border-white"></div>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900 leading-none mb-1">NCR Legal Assistant</h3>
                  <p className="text-[10px] text-slate-500 font-medium uppercase tracking-wider">Supreme & High Court Verified</p>
                </div>
              </div>
              <Shield className="h-5 w-5 text-slate-400" />
            </div>

            <div className="h-[450px] overflow-y-auto p-6 space-y-4 bg-[#fcfcfd] text-left">
              <AnimatePresence initial={false}>
                {messages.map((m, i) => (
                  <motion.div 
                    key={i} 
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div className={`max-w-[85%] rounded-2xl px-5 py-3.5 text-sm leading-relaxed shadow-sm ${
                      m.role === "user" 
                        ? "bg-slate-900 text-white rounded-tr-none" 
                        : "bg-white text-slate-800 border border-slate-100 rounded-tl-none"
                    }`}>
                      {m.content}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
              
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white border border-slate-100 rounded-2xl rounded-tl-none px-5 py-3 shadow-sm">
                    <div className="flex gap-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-blue-400 animate-bounce [animation-delay:-0.3s]"></span>
                      <span className="h-1.5 w-1.5 rounded-full bg-blue-400 animate-bounce [animation-delay:-0.15s]"></span>
                      <span className="h-1.5 w-1.5 rounded-full bg-blue-400 animate-bounce"></span>
                    </div>
                  </div>
                </div>
              )}

              {isPaywallActive && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-8 rounded-2xl border-2 border-amber-100 bg-amber-50/50 p-8 text-center backdrop-blur-sm"
                >
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-amber-600 text-white shadow-lg shadow-amber-200">
                    <Lock className="h-8 w-8" />
                  </div>
                  <h3 className="mb-2 text-xl font-bold text-slate-900">Elite Strategy Call</h3>
                  <p className="mb-6 text-sm text-slate-600 leading-relaxed">
                    Consult with a senior High Court Advocate specialized for Supreme Court and NRI Marital Disputes.
                  </p>
                  <Link href="/book" className="group flex items-center justify-center gap-2 w-full rounded-xl bg-slate-900 py-4 font-bold text-white shadow-xl transition-all hover:bg-amber-600 hover:shadow-amber-200 active:scale-95 text-center">
                    Get Expert Strategy ₹999 <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </motion.div>
              )}
              <div ref={chatEndRef} />
            </div>

            <form onSubmit={handleSendMessage} className="border-t bg-white p-5 flex gap-3 items-center">
              <input
                disabled={isPaywallActive || isTyping}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type court name or NRI query..."
                className="flex-1 bg-slate-50 rounded-xl px-5 py-3.5 text-sm outline-none border border-transparent focus:border-blue-200 transition-all disabled:opacity-50"
              />
              <button 
                type="submit"
                disabled={isPaywallActive || isTyping || !input.trim()}
                className="rounded-xl bg-blue-600 p-3.5 text-white shadow-lg shadow-blue-100 hover:bg-blue-700 active:scale-95 transition-all"
              >
                <Send className="h-5 w-5" />
              </button>
            </form>
          </motion.div>
        </section>

        {/* --- SUPREME COURT HYPE SECTION --- */}
        <section className="py-24 px-6 bg-slate-900 text-white overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
            <Landmark className="absolute top-10 left-10 h-64 w-64" />
            <Crown className="absolute bottom-10 right-10 h-80 w-80" />
          </div>
          
          <div className="mx-auto max-w-6xl relative z-10">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 text-amber-500 border border-amber-500/20 text-xs font-bold uppercase tracking-widest mb-6"
                >
                  <Trophy className="h-3.5 w-3.5" /> Elite Legal Representation
                </motion.div>
                <h2 className="text-4xl md:text-5xl font-black mb-8 leading-tight">
                  Because Your Case Deserves the <span className="text-amber-500">Highest Court</span> Attention.
                </h2>
                <div className="space-y-6">
                  {[
                    { title: "Special Leave Petitions (SLP)", desc: "Direct access to the Supreme Court for challenging High Court orders.", link: "/judgments" },
                    { title: "Transfer Petitions", desc: "Moving your case from one state to another for safety and convenience.", link: "/faq" },
                    { title: "Advocate-on-Record (AoR)", desc: "Consult directly with lawyers authorized to file in the Supreme Court.", link: "/about" },
                  ].map((item, idx) => (
                    <Link href={item.link} key={idx} className="flex gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group">
                      <div className="h-10 w-10 rounded-full bg-amber-500/20 flex items-center justify-center text-amber-500 shrink-0">
                        <CheckCircle2 className="h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-lg text-white mb-1 group-hover:text-amber-500 transition-colors">{item.title}</h4>
                        <p className="text-sm text-slate-400">{item.desc}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
              <div className="relative">
                <div className="aspect-square rounded-[3rem] bg-gradient-to-br from-amber-500 to-blue-700 p-1">
                  <div className="h-full w-full rounded-[2.9rem] bg-slate-900 p-12 flex flex-col justify-center text-center">
                    <Landmark className="h-24 w-24 text-amber-500 mx-auto mb-8" />
                    <h3 className="text-3xl font-black mb-4 italic">"Satyameva Jayate"</h3>
                    <p className="text-slate-400 mb-8 italic">Truth alone triumphs. Get the justice you deserve in the highest judicial forum.</p>
                    <Link href="/judgments" className="inline-flex items-center justify-center gap-2 bg-amber-500 text-slate-900 px-8 py-4 rounded-xl font-black hover:bg-amber-400 transition-all">
                      View SC Judgments <ArrowRight className="h-5 w-5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* --- GLOBAL NRI CTA --- */}
        <section className="bg-indigo-600 py-16 px-6 text-white text-center">
           <div className="mx-auto max-w-4xl flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="text-left">
                 <h2 className="text-3xl font-black mb-2">Living outside India?</h2>
                 <p className="text-indigo-100">Specialized remote divorce services for NRIs in USA, UK, Canada & UAE.</p>
              </div>
              <Link href="/nri" className="bg-white text-indigo-600 px-8 py-4 rounded-xl font-black hover:bg-indigo-50 transition-all shadow-xl whitespace-nowrap">
                 Explore NRI Segment <ArrowRight className="h-5 w-5 inline ml-1" />
              </Link>
           </div>
        </section>

        {/* --- ALL COURTS SECTION --- */}
        <section id="locations" className="py-24 px-6 bg-slate-50">
          <div className="mx-auto max-w-6xl text-center">
            <h2 className="text-4xl font-extrabold text-slate-900 mb-12">Every Court. Every Case.</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {COURT_LOCATIONS.map((loc, i) => (
                <div key={i} className="flex flex-col gap-2 rounded-2xl border border-slate-200 bg-white p-6 hover:shadow-xl transition-all border-t-4 border-t-blue-600 text-left">
                  <div className="flex items-center gap-2 text-blue-600">
                    <Gavel className="h-4 w-4" />
                    <span className="text-[10px] font-bold uppercase tracking-widest">{loc.type}</span>
                  </div>
                  <span className="text-lg font-bold text-slate-800">{loc.name}</span>
                  <div className="flex items-center gap-1.5 text-slate-500 text-xs">
                    <MapPin className="h-3 w-3" />
                    {loc.district}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-slate-900 text-white pt-20 pb-10 px-6">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16 text-center md:text-left">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center justify-center md:justify-start gap-2 font-bold mb-6">
                <Scale className="h-6 w-6 text-blue-500" />
                <span className="text-2xl tracking-tight">DelhiDivorce.ai</span>
              </div>
              <p className="text-slate-400 max-w-sm mx-auto md:mx-0 mb-6 leading-relaxed">
                Specialized legal network for Supreme Court, Delhi High Court and all District Family Courts in NCR.
              </p>
            </div>
            <div>
              <h5 className="font-bold mb-6">Global Services</h5>
              <ul className="space-y-3 text-slate-400 text-sm">
                <li><Link href="/nri" className="text-indigo-400 font-bold hover:text-white transition-colors underline decoration-indigo-500/50 underline-offset-4 font-bold">NRI Remote Divorce</Link></li>
                <li><Link href="/judgments" className="hover:text-white transition-colors">Supreme Court SLPs</Link></li>
                <li><Link href="/faq" className="hover:text-white transition-colors">High Court Writs</Link></li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold mb-6">Quick Links</h5>
              <ul className="space-y-3 text-slate-400 text-sm">
                <li><Link href="/judgments" className="hover:text-white transition-colors text-amber-500 font-bold">Supreme Court Cases</Link></li>
                <li><Link href="/faq" className="hover:text-white transition-colors">Legal FAQ</Link></li>
                <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 text-center">
            <p className="text-[10px] text-slate-600 max-w-3xl mx-auto uppercase tracking-[0.2em] leading-relaxed">
              Serving: Saket • Dwarka • Rohini • Patiala House • Tis Hazari • Karkardooma • High Court • Supreme Court • Surajpur • Noida • Gurugram • Faridabad • Ghaziabad
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
