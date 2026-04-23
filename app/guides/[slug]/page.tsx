"use client";

import React from "react";
import { useParams } from "next/navigation";
import { ArrowLeft, Clock, Calendar, User, Share2, Bookmark, Scale, ShieldCheck, Globe, Zap, ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

// --- EXPANDED FULL GUIDE CONTENT ---
const GUIDE_CONTENT: Record<string, any> = {
  "mutual-consent-divorce-delhi": {
    title: "The Step-by-Step Guide to Mutual Consent Divorce in Delhi",
    subtitle: "A complete roadmap to ending your marriage peacefully under Section 13B of the Hindu Marriage Act.",
    author: "Senior Advocate Panel",
    date: "May 15, 2024",
    readTime: "12 min",
    icon: <Zap className="h-12 w-12 text-amber-500" />,
    sections: [
      {
        h: "What is Mutual Consent Divorce?",
        p: "Mutual consent divorce is a legal process where both spouses agree to terminate their marriage peacefully. In India, this is governed by Section 13B of the Hindu Marriage Act, 1955. It is the most dignified way to separate, as it avoids the lengthy and often bitter allegations involved in contested divorces."
      },
      {
        h: "Essential Eligibility Criteria",
        p: "To file for a mutual consent divorce in Delhi NCR, certain conditions must be met: (1) Both parties must have been living separately for at least one year. (2) They have not been able to live together as husband and wife. (3) They have mutually agreed that the marriage should be dissolved."
      },
      {
        h: "The 'First Motion' (Section 13B(1))",
        p: "The process begins with filing a joint petition in the relevant Family Court (e.g., Saket, Dwarka, Rohini). Both parties record their statements on oath. The court then examines the petition and the statements to ensure consent is free and not obtained by force or fraud. Once satisfied, the court passes an order for the First Motion."
      },
      {
        h: "The 6-Month Cooling-Off Period",
        p: "After the First Motion, the law mandates a 6-month 'cooling-off' period. This time is intended for the couple to reconsider their decision. However, following the landmark Supreme Court ruling in Amardeep Singh v. Harveen Kaur, this period can be waived if the parties have already been living separately for a long time and all settlements are finalized."
      },
      {
        h: "The 'Second Motion' (Section 13B(2))",
        p: "Between 6 to 18 months after the First Motion (unless waived), the parties file for the Second Motion. Statements are recorded again, and the court confirms that the parties still wish to divorce. The judge then passes a final decree of divorce, legally dissolving the marriage."
      },
      {
        h: "Key Settlements: Alimony, Property, and Custody",
        p: "Before filing the First Motion, it is critical to have a written 'Memorandum of Understanding' (MoU). This should clearly state the agreements on: (1) Permanent Alimony/Maintenance (2) Division of joint properties and assets (3) Custody and visitation rights for children. Finalizing these details beforehand prevents future legal hurdles."
      }
    ]
  },
  "nri-remote-filing-india": {
    title: "NRI Remote Filing: The Complete Roadmap",
    subtitle: "How to handle your Indian divorce from abroad without multiple trips and career disruption.",
    author: "Global Legal Team",
    date: "June 01, 2024",
    readTime: "15 min",
    icon: <Globe className="h-12 w-12 text-indigo-500" />,
    sections: [
      {
        h: "The Challenge for NRIs",
        p: "For Indians living in the USA, UK, Canada, or UAE, returning to India for every court hearing is practically impossible. Careers, visa statuses, and the sheer cost of travel make traditional litigation a nightmare. Fortunately, the Delhi High Court and Supreme Court have paved the way for remote legal processes."
      },
      {
        h: "Special Power of Attorney (SPA)",
        p: "The most vital tool for an NRI is the Special Power of Attorney. You can authorize a trusted representative in India to sign the petition and appear on your behalf for procedural matters. The SPA must be properly drafted, notarized in your country of residence, and attested by the Indian Embassy or Consulate."
      },
      {
        h: "Video Conferencing (VC) Hearings",
        p: "Family Courts in Delhi (Saket, Dwarka, Patiala House, etc.) are now equipped for VC hearings. Your statement for both the First and Second Motion can be recorded via a secure link while you are in your home country. This eliminates the need for physical presence in court."
      },
      {
        h: "Jurisdiction & Governing Law",
        p: "Even if you live abroad, you can file for divorce in India if: (1) The marriage was solemnized in India. (2) You last resided together in India. (3) The respondent currently resides in India. Filing in India is often preferred to ensure the decree is easily recognized for property and family matters within the country."
      },
      {
        h: "Enforcement of Foreign Decrees",
        p: "Many NRIs obtain a divorce in a foreign court. However, these are not always automatically valid in India, especially if the other spouse did not participate or if the grounds used are not recognized under Indian law. A mutual consent decree from India is the safest way to ensure your legal status is clear globally."
      }
    ]
  },
  "alimony-calculation-guide": {
    title: "How Alimony is Calculated in Delhi NCR",
    subtitle: "A detailed look at maintenance laws, the Rajnesh v. Neha guidelines, and financial security.",
    author: "Financial Legal Expert",
    date: "June 05, 2024",
    readTime: "14 min",
    icon: <Scale className="h-12 w-12 text-blue-500" />,
    sections: [
      {
        h: "Maintenance vs. Permanent Alimony",
        p: "Maintenance (Interim or Monthly) is paid while the case is pending or on a monthly basis after divorce. Permanent Alimony is a one-time lump sum payment made at the time of final settlement. The choice depends on the mutual agreement of the parties or the court's discretion."
      },
      {
        h: "The 25-33% Guideline",
        p: "While there is no fixed mathematical formula, Indian courts generally award between 25% and 33% of the husband's net monthly income as maintenance to the wife and children. This percentage can vary based on the specific needs and liabilities of both parties."
      },
      {
        h: "The Landmark 'Rajnesh v. Neha' Judgment",
        p: "The Supreme Court has mandated that both spouses must file a comprehensive 'Affidavit of Assets and Liabilities'. This includes details of income, bank accounts, property, investments, and even lifestyle expenses (like club memberships and travel). Hiding financial information can now lead to serious contempt of court."
      },
      {
        h: "Factors Influencing the Amount",
        p: "Courts consider: (1) The standard of living enjoyed during the marriage. (2) The age and health of the spouses. (3) The educational and financial background of the wife. (4) The reasonable needs of the children. (5) The husband's actual earning capacity and his mandatory liabilities (like supporting aged parents)."
      },
      {
        h: "Can a Working Wife Claim Alimony?",
        p: "Yes. If there is a significant disparity between the incomes of the husband and wife, or if the wife's income is insufficient to maintain the lifestyle she was accustomed to, the court can award maintenance to bridge the gap."
      }
    ]
  },
  "child-custody-rights-delhi": {
    title: "Child Custody Rights for Mothers and Fathers",
    subtitle: "Navigating visitation, shared parenting, and the 'Welfare of the Child' in Delhi Courts.",
    author: "Family Law Specialist",
    date: "June 10, 2024",
    readTime: "16 min",
    icon: <ShieldCheck className="h-12 w-12 text-emerald-500" />,
    sections: [
      {
        h: "The Supreme Principle: Welfare of the Child",
        p: "In any custody battle in Delhi Family Courts, the legal rights of parents are secondary to the 'Best Interest and Welfare of the Minor Child'. The court looks at who can provide the best emotional, educational, and stable environment."
      },
      {
        h: "Types of Custody in India",
        p: "1. Physical Custody: Where the child resides. 2. Legal Custody: The right to make major life decisions (education, healthcare). 3. Joint Custody: Both parents share legal custody, even if physical custody is with one. 4. Visitation Rights: The non-custodial parent's right to meet the child."
      },
      {
        h: "Custody of Children Under 5 Years",
        p: "Generally, the 'Tender Years' doctrine applies, and custody of children under the age of 5 is often given to the mother. However, this is not an absolute rule; if the mother is found unfit, the father can be awarded custody."
      },
      {
        h: "Fathers' Rights and Shared Parenting",
        p: "Modern judgments strongly support the child's right to the love and affection of both parents. Courts are increasingly granting 'Shared Parenting' and extensive visitation (including overnight stays and vacation time) to fathers to ensure they remain an active part of the child's life."
      },
      {
        h: "Child's Preference",
        p: "Once a child reaches the age of 9 or above, the judge often interviews the child in the privacy of the court chambers to understand their preference. While not binding, the child's wish carries significant weight in the final decision."
      }
    ]
  }
};

export default function GuideDetail() {
  const params = useParams();
  const slug = params.slug as string;
  const content = GUIDE_CONTENT[slug];

  if (!content) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Guide Not Found</h1>
          <Link href="/guides" className="text-primary font-bold hover:underline">Back to All Guides</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 pb-20">
      {/* --- TOP BAR --- */}
      <div className="border-b bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="mx-auto flex max-w-4xl px-6 py-4 items-center justify-between">
          <Link href="/guides" className="flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-primary transition-colors group">
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back to Guides
          </Link>
          <div className="flex gap-4">
            <button className="text-slate-400 hover:text-primary transition-colors" title="Share"><Share2 size={18}/></button>
            <button className="text-slate-400 hover:text-primary transition-colors" title="Save"><Bookmark size={18}/></button>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-4xl px-6 py-16">
        {/* --- HEADER --- */}
        <header className="mb-12">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-8"
          >
            {content.icon}
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-black mb-6 leading-tight text-slate-900 tracking-tight"
          >
            {content.title}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl md:text-2xl text-slate-500 mb-10 leading-relaxed font-medium"
          >
            {content.subtitle}
          </motion.p>
          
          <div className="flex flex-wrap items-center gap-6 text-sm font-bold text-slate-400 border-y py-8 border-slate-100">
            <div className="flex items-center gap-2">
              <div className="h-10 w-10 rounded-full bg-primary-light flex items-center justify-center text-primary">
                <User size={20} />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-slate-400">Written By</p>
                <p className="text-slate-900">{content.author}</p>
              </div>
            </div>
            <div className="h-8 w-px bg-slate-100 hidden sm:block"></div>
            <div className="flex items-center gap-2">
              <Calendar size={18} className="text-slate-300" />
              <div>
                <p className="text-[10px] uppercase tracking-widest text-slate-400">Published</p>
                <p className="text-slate-600">{content.date}</p>
              </div>
            </div>
            <div className="h-8 w-px bg-slate-100 hidden sm:block"></div>
            <div className="flex items-center gap-2">
              <Clock size={18} className="text-primary" />
              <div>
                <p className="text-[10px] uppercase tracking-widest text-slate-400">Reading Time</p>
                <p className="text-primary">{content.readTime}</p>
              </div>
            </div>
          </div>
        </header>

        {/* --- ARTICLE CONTENT --- */}
        <article className="space-y-16">
          {content.sections.map((section: any, idx: number) => (
            <motion.div 
              key={idx} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h2 className="text-3xl font-extrabold text-slate-800 flex items-center gap-3">
                <div className="h-8 w-1 bg-primary rounded-full"></div>
                {section.h}
              </h2>
              <p className="text-xl text-slate-600 leading-relaxed font-light">
                {section.p}
              </p>
            </motion.div>
          ))}
        </article>

        {/* --- IN-ARTICLE CTA --- */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-24 p-12 rounded-[3rem] bg-slate-900 text-white relative overflow-hidden shadow-2xl"
        >
          <div className="absolute top-0 right-0 p-12 opacity-10 rotate-12"><Scale size={180} /></div>
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 text-primary-light border border-primary/30 text-[10px] font-black uppercase tracking-widest mb-6">
              Expert Consultation
            </div>
            <h3 className="text-3xl md:text-4xl font-black mb-6 leading-tight">Apply this Strategy to <br/><span className="text-primary text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">Your Case Today.</span></h3>
            <p className="text-lg text-slate-400 mb-10 max-w-xl leading-relaxed">
              Every marital dispute is unique. While this guide provides the roadmap, our senior advocates provide the steering. Get a private 30-min strategy session.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/book" className="inline-flex items-center justify-center gap-3 bg-primary px-10 py-5 rounded-2xl font-black text-white hover:bg-primary-dark transition-all shadow-xl group">
                Book My Session ₹999 <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="/" className="inline-flex items-center justify-center gap-3 bg-white/10 px-10 py-5 rounded-2xl font-bold text-white hover:bg-white/20 transition-all backdrop-blur-sm">
                Ask AI Assistant
              </Link>
            </div>
            <div className="mt-8 flex items-center gap-6 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
              <span className="flex items-center gap-1.5"><CheckCircle2 size={14} className="text-emerald-500" /> 100% Confidential</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 size={14} className="text-emerald-500" /> Verified Advocates</span>
            </div>
          </div>
        </motion.div>
      </main>

      {/* --- FOOTER --- */}
      <footer className="mt-20 border-t bg-slate-50 py-16 px-6 text-center">
        <div className="max-w-2xl mx-auto">
          <p className="text-sm text-slate-400 leading-relaxed mb-8">
            <strong>LEGAL DISCLAIMER:</strong> The information provided in this comprehensive guide is for general educational and informational purposes only. Laws and procedures in Delhi NCR Family Courts can change based on new judgments and administrative orders. This content does not constitute legal advice and does not create an attorney-client relationship. Always consult with a qualified legal professional before making any legal decisions.
          </p>
          <div className="flex justify-center gap-8 text-[10px] font-black uppercase tracking-widest text-slate-300">
            <Link href="/privacy" className="hover:text-primary transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-primary transition-colors">Terms</Link>
            <Link href="/disclaimer" className="hover:text-primary transition-colors">Disclaimer</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
