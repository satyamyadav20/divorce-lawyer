"use client";

import React from "react";
import { Scale, Globe, BookText } from "lucide-react";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from "framer-motion";

export default function Navbar() {
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  const navLinks = [
    { href: "/nri", label: "NRI Services", icon: <Globe className="h-3.5 w-3.5" />, color: "text-secondary" },
    { href: "/judgments", label: "SC Cases" },
    { href: "/guides", label: "Legal Guides", icon: <BookText className="h-3.5 w-3.5" /> },
    { href: "/faq", label: "FAQ" },
    { href: "/about", label: "Process" },
  ];

  return (
    <nav className="glass-nav">
      <div className="mx-auto flex max-w-[90rem] items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-primary p-1.5 rounded-lg text-white group-hover:rotate-12 transition-transform shadow-sm">
            <Scale className="h-5 w-5" />
          </div>
          <span className="text-xl font-bold tracking-tight text-foreground leading-none">
            DelhiDivorce<span className="text-primary">.ai</span>
          </span>
        </Link>
        
        <div className="hidden space-x-6 text-[13px] font-bold lg:flex text-slate-500 uppercase tracking-tight">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-1 transition-all relative py-1 ${
                isActive(link.href)
                  ? (link.color || "text-primary")
                  : "hover:text-primary"
              }`}
            >
              {link.icon}
              {link.label}
              {isActive(link.href) && (
                <motion.div
                  layoutId="nav-underline"
                  className={`absolute -bottom-1 left-0 right-0 h-0.5 ${link.href === '/nri' ? 'bg-secondary' : 'bg-primary'}`}
                />
              )}
            </Link>
          ))}
          <Link 
            href="/#locations" 
            className="hover:text-primary transition-colors py-1"
          >
            Our Courts
          </Link>
        </div>

        <Link href="/book" className="btn-elite">
          Consult Lawyer
        </Link>
      </div>
    </nav>
  );
}
