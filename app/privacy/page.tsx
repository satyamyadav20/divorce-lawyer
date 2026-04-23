"use client";

import Link from 'next/link';
import { Scale, ArrowLeft, ShieldCheck, Lock, EyeOff, FileText } from 'lucide-react';

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <nav className="sticky top-0 z-50 border-b bg-white/70 backdrop-blur-xl px-6 py-4">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-bold text-blue-900">
            <Scale className="h-6 w-6 text-blue-600" />
            <span className="text-xl tracking-tight">DelhiDivorce.ai</span>
          </Link>
          <Link href="/" className="text-sm font-semibold text-slate-500 hover:text-blue-600 flex items-center gap-1">
            <ArrowLeft className="h-4 w-4" /> Back
          </Link>
        </div>
      </nav>

      <main className="mx-auto max-w-4xl px-6 py-16">
        <div className="bg-white rounded-[2rem] border border-slate-200 shadow-xl overflow-hidden">
          <div className="bg-slate-900 p-12 text-white">
            <ShieldCheck className="h-12 w-12 text-blue-400 mb-6" />
            <h1 className="text-4xl font-black mb-4">Privacy Policy</h1>
            <p className="text-slate-400">Last Updated: May 2024</p>
          </div>
          
          <div className="p-12 prose prose-slate max-w-none">
            <section className="mb-10">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2"><Lock className="h-5 w-5 text-blue-600" /> Our Commitment</h2>
              <p className="text-slate-600 leading-relaxed">
                At DelhiDivorce.ai, we understand the sensitivity of family legal matters. Your privacy is not just a policy; it is the foundation of our platform. We use bank-grade encryption to ensure your personal stories and legal queries remain between you and your advocate.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2"><EyeOff className="h-5 w-5 text-blue-600" /> Information We Collect</h2>
              <ul className="space-y-4 text-slate-600">
                <li className="flex gap-3">
                  <div className="h-2 w-2 rounded-full bg-blue-600 mt-2 shrink-0"></div>
                  <span><strong>AI Chat Data:</strong> Questions asked during the free AI consultation are anonymized and used only to improve the assistant's accuracy.</span>
                </li>
                <li className="flex gap-3">
                  <div className="h-2 w-2 rounded-full bg-blue-600 mt-2 shrink-0"></div>
                  <span><strong>Lead Information:</strong> Name, WhatsApp number, and Case Type provided during the booking process.</span>
                </li>
                <li className="flex gap-3">
                  <div className="h-2 w-2 rounded-full bg-blue-600 mt-2 shrink-0"></div>
                  <span><strong>Payment Details:</strong> We do not store credit card info. All payments are processed securely via Razorpay.</span>
                </li>
              </ul>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2"><FileText className="h-5 w-5 text-blue-600" /> Data Sharing</h2>
              <p className="text-slate-600 leading-relaxed">
                We only share your contact details and case summary with the **one specific advocate** assigned to your case. We never sell your data to third-party marketing companies or other law firms.
              </p>
            </section>

            <div className="mt-12 p-8 rounded-2xl bg-blue-50 border border-blue-100">
              <h4 className="font-bold text-blue-900 mb-2">Legal Disclaimer</h4>
              <p className="text-xs text-blue-700 leading-relaxed uppercase tracking-wider">
                DelhiDivorce.ai is a legal technology platform, not a law firm. Using our site does not create an attorney-client relationship until you are formally matched and consult with an advocate.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
