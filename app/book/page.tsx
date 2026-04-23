"use client";

import React, { useState } from "react";
import { Scale, ShieldCheck, MapPin, ClipboardList, Phone, User, ArrowRight, Globe, CheckCircle2, Shield, Lock } from "lucide-react";
import Link from 'next/link';
import { motion, AnimatePresence } from "framer-motion";

export default function BookConsultation() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    caseType: "",
    location: "",
    summary: "",
    tier: "" 
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const selectTier = (tier: 'standard' | 'elite') => {
    setFormData({ ...formData, tier });
    setStep(2);
  };

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const price = formData.tier === 'elite' ? "₹4,999" : "₹999";
    alert(`Redirecting to Razorpay for ${formData.tier.toUpperCase()} session: ${price}`);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <nav className="border-b bg-white px-6 py-4">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-bold text-blue-900">
            <Scale className="h-6 w-6 text-blue-600" />
            <span className="text-xl tracking-tight">DelhiDivorce.ai</span>
          </Link>
          <div className="text-sm font-bold text-slate-400 uppercase tracking-widest">
            Step {step} of 3
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-4xl px-6 py-12">
        
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div 
              key="step1"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <div className="text-center mb-12">
                <h1 className="text-4xl font-black mb-4">Choose Your Consultation Type</h1>
                <p className="text-slate-600">Select the level of expertise required for your situation.</p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <button 
                  onClick={() => selectTier('standard')}
                  className="group relative bg-white p-8 rounded-[2rem] border-2 border-slate-200 text-left hover:border-blue-600 transition-all hover:shadow-2xl"
                >
                  <div className="mb-6 h-12 w-12 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all">
                    <User className="h-6 w-6" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Standard Consult</h3>
                  <p className="text-slate-500 text-sm mb-6">Ideal for local residents and basic procedural clarity.</p>
                  <ul className="space-y-3 mb-8">
                    <li className="flex items-center gap-2 text-sm text-slate-600"><CheckCircle2 className="h-4 w-4 text-emerald-500" /> 30-min Strategy Call</li>
                    <li className="flex items-center gap-2 text-sm text-slate-600"><CheckCircle2 className="h-4 w-4 text-emerald-500" /> District Court Expertise</li>
                    <li className="flex items-center gap-2 text-sm text-slate-600"><CheckCircle2 className="h-4 w-4 text-emerald-500" /> Basic Document Checklist</li>
                  </ul>
                  <div className="flex items-center justify-between mt-auto">
                    <span className="font-bold text-blue-600 group-hover:underline flex items-center gap-1">Select Standard <ArrowRight className="h-4 w-4" /></span>
                  </div>
                </button>

                <button 
                  onClick={() => selectTier('elite')}
                  className="group relative bg-slate-900 p-8 rounded-[2rem] border-2 border-slate-800 text-left hover:border-amber-500 transition-all hover:shadow-2xl text-white overflow-hidden"
                >
                  <div className="absolute top-0 right-0 bg-amber-500 text-slate-900 px-4 py-1 font-black text-[10px] uppercase tracking-widest rounded-bl-xl">Recommended</div>
                  <div className="mb-6 h-12 w-12 rounded-2xl bg-amber-500 flex items-center justify-center text-slate-900 group-hover:bg-amber-400 transition-all">
                    <Globe className="h-6 w-6" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2 text-white">Elite / NRI Session</h3>
                  <p className="text-slate-400 text-sm mb-6">For NRI cases, Supreme Court matters, or complex cross-border assets.</p>
                  <ul className="space-y-3 mb-8">
                    <li className="flex items-center gap-2 text-sm text-slate-300"><CheckCircle2 className="h-4 w-4 text-amber-500" /> 60-min Deep Dive Session</li>
                    <li className="flex items-center gap-2 text-sm text-slate-300"><CheckCircle2 className="h-4 w-4 text-amber-500" /> Remote Court Handling (VC)</li>
                    <li className="flex items-center gap-2 text-sm text-slate-300"><CheckCircle2 className="h-4 w-4 text-amber-500" /> SPA (Power of Attorney) Drafting</li>
                    <li className="flex items-center gap-2 text-sm text-slate-300"><CheckCircle2 className="h-4 w-4 text-amber-500" /> Global Asset Management</li>
                  </ul>
                  <div className="flex items-center justify-between mt-auto">
                    <span className="font-bold text-amber-500 group-hover:underline flex items-center gap-1">Select Elite <ArrowRight className="h-4 w-4" /></span>
                  </div>
                </button>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div 
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="max-w-xl mx-auto bg-white p-10 rounded-[2.5rem] shadow-xl border border-slate-100"
            >
              <h2 className="text-2xl font-bold mb-6">Tell us about yourself</h2>
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-slate-400">Full Name</label>
                  <input required name="name" value={formData.name} onChange={handleChange} className="w-full bg-slate-50 rounded-xl p-4 outline-none border border-transparent focus:border-blue-600 transition-all" placeholder="Enter name" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-slate-400">WhatsApp Number</label>
                  <input required type="tel" name="phone" value={formData.phone} onChange={handleChange} className="w-full bg-slate-50 rounded-xl p-4 outline-none border border-transparent focus:border-blue-600 transition-all" placeholder="+91..." />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-slate-400">Your Current Location</label>
                  <select required name="location" value={formData.location} onChange={handleChange} className="w-full bg-slate-50 rounded-xl p-4 outline-none border border-transparent focus:border-blue-600 transition-all">
                    <option value="">Select City/Country</option>
                    <option value="Delhi">Delhi NCR</option>
                    <option value="USA">USA / Canada</option>
                    <option value="UK">UK / Europe</option>
                    <option value="UAE">UAE / Middle East</option>
                    <option value="Australia">Australia / Singapore</option>
                  </select>
                </div>
                <button onClick={nextStep} disabled={!formData.name || !formData.phone || !formData.location} className="w-full bg-slate-900 py-5 rounded-2xl text-white font-bold shadow-xl hover:bg-blue-600 transition-all disabled:opacity-50">Continue to Case Details</button>
                <button onClick={() => setStep(1)} className="w-full text-slate-400 font-bold text-sm">Change Service Type</button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div 
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-xl mx-auto bg-white p-10 rounded-[2.5rem] shadow-xl border border-slate-100"
            >
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold">Case Information</h2>
                <div className={`px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${formData.tier === 'elite' ? 'bg-amber-100 text-amber-700' : 'bg-blue-100 text-blue-700'}`}>
                  {formData.tier} Session
                </div>
              </div>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-slate-400">Type of Case</label>
                  <select required name="caseType" value={formData.caseType} onChange={handleChange} className="w-full bg-slate-50 rounded-xl p-4 outline-none border border-transparent focus:border-blue-600 transition-all">
                    <option value="">Select Category</option>
                    <option value="Mutual">Mutual Consent</option>
                    <option value="Contested">Contested / Fighting</option>
                    <option value="NRI">NRI / Global Dispute</option>
                    <option value="Alimony">Alimony & Assets</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-slate-400">Brief Summary (Confidential)</label>
                  <textarea rows={4} name="summary" value={formData.summary} onChange={handleChange} className="w-full bg-slate-50 rounded-xl p-4 outline-none border border-transparent focus:border-blue-600 transition-all" placeholder="E.g. We were married in Delhi, I live in NYC, need to waive the 6-month period..." />
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex items-start gap-3">
                   <Shield className="h-5 w-5 text-blue-600 shrink-0" />
                   <p className="text-[10px] text-slate-500 uppercase font-bold leading-relaxed tracking-tight">Your data is bank-grade encrypted. We only share this with your assigned Supreme/High Court advocate.</p>
                </div>
                <button type="submit" className={`w-full py-5 rounded-2xl text-white font-black shadow-2xl transition-all hover:-translate-y-1 ${formData.tier === 'elite' ? 'bg-amber-600 hover:bg-amber-700' : 'bg-emerald-600 hover:bg-emerald-700'}`}>
                  Proceed to Secure Checkout
                </button>
                <button type="button" onClick={prevStep} className="w-full text-slate-400 font-bold text-sm">Back to Contact Details</button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-16 flex justify-center gap-12 opacity-30 grayscale hover:opacity-100 transition-all duration-700">
           <div className="flex items-center gap-2"><Lock size={16}/><span className="text-[10px] font-bold uppercase">SSL Secured</span></div>
           <div className="flex items-center gap-2"><Scale size={16}/><span className="text-[10px] font-bold uppercase">AOR Network</span></div>
           <div className="flex items-center gap-2"><Globe size={16}/><span className="text-[10px] font-bold uppercase">Global Reach</span></div>
        </div>
      </main>

      <footer className="mt-20 border-t bg-white py-8 text-center text-xs text-slate-400">
        © 2024 DelhiDivorce.ai | 100% Confidential Professional Legal Bridge.
      </footer>
    </div>
  );
}
