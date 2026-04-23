import Link from 'next/link';
import { Scale, ArrowLeft, ShieldAlert } from 'lucide-react';

export default function DisclaimerPage() {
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
            <ShieldAlert className="h-12 w-12 text-amber-400 mb-6" />
            <h1 className="text-4xl font-black mb-4">Legal Disclaimer</h1>
            <p className="text-slate-400">Please Read Carefully</p>
          </div>
          
          <div className="p-12 prose prose-slate max-w-none">
            <section className="mb-10 text-center">
              <h2 className="text-2xl font-bold mb-4">Not a Law Firm</h2>
              <p className="text-slate-600 leading-relaxed text-lg font-medium">
                DelhiDivorce.ai is a technology platform and NOT a law firm.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-xl font-bold mb-4">1. No Attorney-Client Relationship</h2>
              <p className="text-slate-600 leading-relaxed">
                Use of this website, its AI assistant, or any communication with DelhiDivorce.ai does not create an attorney-client relationship. Such a relationship is only formed after you are formally matched and enter into a specific agreement with an independent advocate.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-xl font-bold mb-4">2. General Information Only</h2>
              <p className="text-slate-600 leading-relaxed">
                All content, including AI responses, FAQs, and judgment summaries, is provided for general informational purposes only. It does not constitute final legal advice and should not be relied upon as such.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-xl font-bold mb-4">3. Local Jurisdiction</h2>
              <p className="text-slate-600 leading-relaxed">
                Our services and information are specifically tailored for the laws and procedures of Delhi NCR, India.
              </p>
            </section>

            <div className="mt-12 p-8 rounded-2xl bg-amber-50 border border-amber-100">
              <p className="text-sm text-amber-900 leading-relaxed">
                By using DelhiDivorce.ai, you acknowledge and agree that any decision you make based on information found on this platform is your sole responsibility.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
