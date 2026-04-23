"use client";

import Link from 'next/link';
import { Scale, MessageCircle, IndianRupee, Handshake, UserCheck, ShieldCheck, Clock, MapPin, ArrowRight, Lightbulb, TrendingUp } from 'lucide-react';
import { motion } from "framer-motion";

export default function AboutPage() {
  const steps = [
    {
      icon: <MessageCircle className="h-8 w-8 text-blue-600" />,
      title: "Interactive AI Guidance",
      desc: "Start with our anonymous AI chat to understand the basics of your case. It's free, instant, and available 24/7 for initial legal advice in Delhi."
    },
    {
      icon: <IndianRupee className="h-8 w-8 text-emerald-600" />,
      title: "Transparent Booking (₹999)",
      desc: "Pay a flat fee of ₹999 for a detailed strategy session. No hidden charges, clear pricing for expert divorce consultation in Delhi."
    },
    {
      icon: <Handshake className="h-8 w-8 text-purple-600" />,
      title: "Handpicked Expert Match",
      desc: "Our legal team reviews your specific case needs and manually assigns the best-suited High Court advocate from our Delhi NCR network."
    },
    {
      icon: <UserCheck className="h-8 w-8 text-blue-600" />,
      title: "Personalized Strategy Session",
      desc: "Receive tailored advice on mutual consent divorce, contested divorce, alimony, and child custody from your assigned Delhi lawyer."
    }
  ];

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      <header className="bg-slate-900 py-24 text-white px-6 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-600/10 skew-x-12 translate-x-20"></div>
        <div className="mx-auto max-w-4xl relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 text-4xl md:text-6xl font-extrabold"
          >
            Your Trusted Partner for <br />
            <span className="text-blue-500">Divorce Legal Advice in Delhi NCR.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-slate-400 max-w-2xl"
          >
            DelhiDivorce.ai is India's leading legal-tech platform, dedicated to providing confidential, affordable, and expert family law guidance across Delhi, Noida, Gurugram, and Ghaziabad.
          </motion.p>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-20">
        {/* --- THE PROBLEM / OUR SOLUTION --- */}
        <section className="mb-24 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-6 text-slate-900">Why Traditional Divorce Legal Services Fall Short in Delhi.</h2>
            <p className="text-slate-600 mb-6 leading-relaxed">
              Navigating divorce in Delhi's complex legal landscape can be daunting. Many individuals face challenges like:
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="mt-1 bg-red-100 p-1 rounded-full"><Scale className="h-4 w-4 text-red-600 rotate-12" /></div>
                <p className="text-sm text-slate-700 font-medium">High & unpredictable consultation fees for divorce lawyers in Delhi.</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-1 bg-red-100 p-1 rounded-full"><Clock className="h-4 w-4 text-red-600" /></div>
                <p className="text-sm text-slate-700 font-medium">Wasted time in court queues at Saket, Dwarka, or Patiala House for basic information.</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-1 bg-red-100 p-1 rounded-full"><ShieldCheck className="h-4 w-4 text-red-600" /></div>
                <p className="text-sm text-slate-700 font-medium">Lack of privacy and sensitive handling for personal family law matters.</p>
              </div>
            </div>
          </div>
          <div className="bg-slate-50 rounded-3xl p-8 border border-slate-100">
            <h3 className="text-2xl font-bold mb-6 text-blue-600">The DelhiDivorce.ai Advantage: Modern Family Law Solutions.</h3>
            <div className="space-y-6">
              <div className="bg-white p-5 rounded-2xl shadow-sm">
                <h4 className="font-bold text-slate-900 mb-1">Localized Expertise for Delhi NCR</h4>
                <p className="text-xs text-slate-500">Our advice is tailored specifically for Delhi High Court and District Family Courts (Saket, Rohini, Dwarka, Patiala House).</p>
              </div>
              <div className="bg-white p-5 rounded-2xl shadow-sm">
                <h4 className="font-bold text-slate-900 mb-1">Fixed-Fee, Transparent Pricing</h4>
                <p className="text-xs text-slate-500">Know exactly what you pay for your initial expert consultation. No hidden costs, just clear legal advice.</p>
              </div>
              <div className="bg-white p-5 rounded-2xl shadow-sm">
                <h4 className="font-bold text-slate-900 mb-1">24/7 AI Support & Confidentiality</h4>
                <p className="text-xs text-slate-500">Get instant answers to your legal questions anonymously, backed by strict data privacy protocols.</p>
              </div>
            </div>
          </div>
        </section>

        {/* --- OUR MISSION & VISION --- */}
        <section className="mb-24 text-center">
          <h2 className="text-3xl font-bold mb-8 text-slate-900">Our Mission: Empowering You Through Legal Clarity.</h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto mb-12">
            At DelhiDivorce.ai, we believe everyone deserves access to clear, compassionate, and competent legal guidance during challenging times. We bridge the gap between complex family law and individuals seeking justice.
          </p>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-blue-50 p-8 rounded-3xl border border-blue-100 shadow-lg">
              <Lightbulb className="h-10 w-10 text-blue-600 mb-4 mx-auto" />
              <h3 className="text-xl font-bold mb-3">Vision for the Future of Family Law</h3>
              <p className="text-slate-700">To be the most trusted and accessible platform for family law services in India, leveraging technology to simplify legal processes and connect clients with the best divorce advocates.</p>
            </div>
            <div className="bg-emerald-50 p-8 rounded-3xl border border-emerald-100 shadow-lg">
              <TrendingUp className="h-10 w-10 text-emerald-600 mb-4 mx-auto" />
              <h3 className="text-xl font-bold mb-3">Commitment to Excellence & Ethics</h3>
              <p className="text-slate-700">We uphold the highest standards of legal ethics, ensuring every client receives unbiased, accurate, and confidential advice from our network of seasoned High Court lawyers.</p>
            </div>
          </div>
        </section>

        {/* --- PROCESS STEPS (How it Works) --- */}
        <section className="mb-32">
          <h2 className="text-3xl font-bold mb-16 text-center text-slate-900">Your Journey to Resolution: How DelhiDivorce.ai Works</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {steps.map((step, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -5 }}
                className="p-6 rounded-3xl bg-slate-50 border border-slate-100 hover:border-blue-200 hover:bg-white hover:shadow-xl transition-all"
              >
                <div className="mb-6">{step.icon}</div>
                <h3 className="text-lg font-bold text-slate-900 mb-3">{step.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/book" className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-8 py-4 font-bold text-white shadow-xl hover:bg-blue-700 transition-all hover:scale-105 active:scale-95">
              Get Started with Your Consultation <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </section>

        {/* --- TEAM/EXPERTISE --- */}
        <section className="bg-blue-900 rounded-[3rem] p-12 text-white text-center">
          <h2 className="text-3xl font-bold mb-8">Our Network: Vetted Senior Divorce Advocates in Delhi NCR</h2>
          <p className="text-blue-100 max-w-2xl mx-auto mb-12">
            We don't just assign any lawyer. We maintain a closed network of 25+ senior advocates in Delhi NCR who have successfully handled 1,000+ family court matters, specializing in mutual consent divorce, contested divorce, alimony, and child custody cases.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <div className="text-4xl font-black mb-2">10Y+</div>
              <div className="text-xs font-bold text-blue-300 uppercase">Avg Experience</div>
            </div>
            <div>
              <div className="text-4xl font-black mb-2">25+</div>
              <div className="text-xs font-bold text-blue-300 uppercase">Expert Advocates</div>
            </div>
            <div>
              <div className="text-4xl font-black mb-2">100%</div>
              <div className="text-xs font-bold text-blue-300 uppercase">Confidential</div>
            </div>
            <div>
              <div className="text-4xl font-black mb-2">9/10</div>
              <div className="text-xs font-bold text-blue-300 uppercase">Client Satisfaction</div>
            </div>
          </div>
        </section>

        {/* --- CTA --- */}
        <div className="mt-32 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready for Expert Legal Advice in Delhi?</h2>
          <p className="text-slate-600 mb-10 max-w-xl mx-auto italic">"The secret of getting ahead is getting started. The secret of getting started is breaking your complex overwhelming tasks into small manageable tasks, and then starting on the first one."</p>
          <Link 
            href="/book" 
            className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-10 py-5 font-bold text-white shadow-xl hover:bg-blue-700 transition-all hover:scale-105 active:scale-95"
          >
            Book Your Confidential Consultation <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </main>

      <footer className="bg-white border-t py-12 text-center text-xs text-slate-400">
        © 2024 DelhiDivorce.ai | Empowering Families with Local Legal Experts.
      </footer>
    </div>
  );
}
