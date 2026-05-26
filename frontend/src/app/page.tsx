"use client";

import { motion } from "framer-motion";
import { Zap, ShieldCheck, BarChart3, ArrowRight, Globe, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-blue-100">
      
      {/* --- Navbar --- */}
      <nav className="fixed top-0 w-full z-50 bg-white/70 backdrop-blur-xl border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-9 w-9 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-200">
              <Zap className="h-5 w-5 text-white fill-current" />
            </div>
            <span className="text-2xl font-black tracking-tighter italic">TalentScopeAI</span>
          </div>
          
          <div className="hidden md:flex items-center gap-10 text-sm font-bold text-slate-500">
            <a href="#features" className="hover:text-blue-600 transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-blue-600 transition-colors">Technology</a>
            <a href="#pricing" className="hover:text-blue-600 transition-colors">Pricing</a>
          </div>

          <div className="flex items-center gap-4">
            <Link href="/dashboard" className="bg-blue-600 text-white px-6 py-3 rounded-2xl font-bold text-sm hover:bg-blue-500 transition-all shadow-xl shadow-slate-200 hover:shadow-blue-200 hover:-translate-y-0.5">
              Get Started Free
            </Link>
          </div>
        </div>
      </nav>

      {/* --- Hero Section --- */}
      <section className="pt-40 pb-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 rounded-full border border-blue-100 mb-8"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
            </span>
            <span className="text-[10px] font-black text-blue-700 uppercase tracking-widest">Next-Gen Job Intelligence</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.9] mb-8"
          >
            Master the <span className="text-blue-600">Pakistan</span> <br /> 
            Job Market with AI.
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-slate-500 font-medium max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            TalentScopeAI uses advanced AI agents to scrape, analyze, and visualize thousands 
            of job listings in real-time. Don't just find a job—find an advantage.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="/dashboard" className="w-full sm:w-auto px-10 py-5 bg-blue-600 text-white rounded-[24px] font-black text-lg shadow-2xl shadow-blue-200 hover:bg-blue-700 transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-2 group">
              Join Now <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <button className="w-full sm:w-auto px-10 py-5 bg-white text-slate-900 border-2 border-slate-100 rounded-[24px] font-black text-lg hover:bg-slate-50 transition-all">
              Watch Demo
            </button>
          </motion.div>
        </div>
      </section>

      {/* --- Floating Dashboard Preview --- */}
      <section className="px-6 relative overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 40 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="max-w-6xl mx-auto bg-slate-900 rounded-[40px] p-4 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)] border-8 border-slate-800"
        >
          <div className="bg-slate-50 rounded-[32px] h-[500px] flex items-center justify-center overflow-hidden grayscale hover:grayscale-0 transition-all duration-700">
             <div className="text-center">
                <BarChart3 className="h-16 w-16 text-slate-200 mx-auto mb-4 animate-bounce" />
                <p className="text-slate-400 font-black uppercase tracking-widest text-xs">Live Interactive Dashboard Preview</p>
             </div>
          </div>
        </motion.div>
        
        {/* Background Gradients */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-blue-400 opacity-20 blur-[120px] -z-10" />
      </section>

      {/* --- Features Grid --- */}
      <section className="py-32 px-6 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12" id="features">
        {[
          { icon: Globe, title: "Multi-Source Scraping", desc: "Automated extraction from LinkedIn, Rozee, and Indeed simultaneously." },
          { icon: ShieldCheck, title: "Data Verification", desc: "Our AI filters out ghost jobs and outdated listings for 99.9% accuracy." },
          { icon: BarChart3, title: "Market Intelligence", desc: "Visualize trends by city, salary brackets, and skill demand." },
        ].map((feat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="space-y-4 text-center md:text-left"
          >
            <div className="h-14 w-14 bg-blue-600 text-white rounded-2xl flex items-center justify-center mx-auto md:mx-0 shadow-xl shadow-slate-200">
              <feat.icon className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold">{feat.title}</h3>
            <p className="text-slate-500 font-medium leading-relaxed">{feat.desc}</p>
          </motion.div>
        ))}
      </section>

      {/* --- Trust Badge / Footer --- */}
      <section className="py-20 border-t border-slate-100 text-center">
         <p className="text-xs font-black text-slate-400 uppercase tracking-[0.3em] mb-10">Trusted by modern job hunters</p>
         <div className="flex flex-wrap justify-center gap-12 opacity-30 grayscale mb-20">
            <span className="text-2xl font-black tracking-tighter">LINKEDIN</span>
            <span className="text-2xl font-black tracking-tighter">INDEED</span>
            <span className="text-2xl font-black tracking-tighter">ROZEE.PK</span>
         </div>
         <p className="text-sm font-bold text-slate-400">© 2026 EmployX Intelligence. All rights reserved.</p>
      </section>

    </div>
  );
}