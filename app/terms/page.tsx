import Link from 'next/link';
import { Scale, ArrowLeft, FileText } from 'lucide-react';

export default function TermsPage() {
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
            <FileText className="h-12 w-12 text-blue-400 mb-6" />
            <h1 className="text-4xl font-black mb-4">Terms of Service</h1>
            <p className="text-slate-400">Last Updated: May 2024</p>
          </div>
          
          <div className="p-12 prose prose-slate max-w-none">
            <section className="mb-10">
              <h2 className="text-2xl font-bold mb-4">1. Acceptance of Terms</h2>
              <p className="text-slate-600 leading-relaxed">
                By accessing and using DelhiDivorce.ai, you agree to be bound by these Terms of Service. If you do not agree, please do not use our platform.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold mb-4">2. Services Provided</h2>
              <p className="text-slate-600 leading-relaxed">
                DelhiDivorce.ai provides an AI legal assistant for general information and connects users with independent legal professionals for consultations. We are not a law firm and do not provide legal advice directly.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold mb-4">3. User Responsibilities</h2>
              <p className="text-slate-600 leading-relaxed">
                You agree to provide accurate information during booking and understand that any information provided by the AI is for informational purposes only.
              </p>
            </section>

            <div className="mt-12 p-8 rounded-2xl bg-blue-50 border border-blue-100">
              <h4 className="font-bold text-blue-900 mb-2">Important Note</h4>
              <p className="text-xs text-blue-700 leading-relaxed uppercase tracking-wider">
                These terms govern your use of the DelhiDivorce.ai platform. Specific legal advice will be provided by your assigned advocate under a separate engagement.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
