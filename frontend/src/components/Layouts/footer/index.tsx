"use client";

import React from "react";
import Link from "next/link";
import { LayoutDashboard, Globe, ShieldCheck, Mail } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-auto w-full border-t border-stroke bg-white py-6 dark:border-dark-3 dark:bg-gray-dark">
      <div className="mx-auto max-w-screen-2xl px-4 md:px-6 2xl:px-10">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          
          {/* Left Side: Branding & Identity */}
          <div className="flex flex-col items-center gap-2 md:items-start">
            <div className="flex items-center gap-2 text-primary">
              <LayoutDashboard size={22} strokeWidth={2.5} />
              <span className="text-lg font-bold tracking-tight text-dark dark:text-white">
                TalentScope<span className="text-primary">AI</span>
              </span>
            </div>
            <p className="text-xs font-medium text-dark-5 dark:text-gray-4">
              Real-time Intelligence for the Modern Job Market.
            </p>
          </div>

          {/* Center: Quick Links with Glassmorphism Hover */}
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2">
            {[
              { label: "Market Insights", path: "/insights", icon: Globe },
              { label: "Privacy Policy", path: "/privacy", icon: ShieldCheck },
              { label: "Support", path: "/support", icon: Mail },
            ].map((item) => (
              <Link
                key={item.label}
                href={item.path}
                className="group flex items-center gap-1.5 text-sm font-medium text-dark-5 transition-all hover:text-primary dark:text-gray-4 dark:hover:text-white"
              >
                <item.icon size={14} className="opacity-60 group-hover:opacity-100" />
                {item.label}
              </Link>
            ))}
          </div>

          {/* Right Side: Copyright & Status */}
          <div className="flex flex-col items-center gap-1 md:items-end">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500"></span>
              </span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-dark-5 dark:text-gray-5">
                System Operational
              </span>
            </div>
            <p className="text-xs text-dark-5 dark:text-gray-5">
              &copy; {currentYear} JobMarket Analytics. All rights reserved.
            </p>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer