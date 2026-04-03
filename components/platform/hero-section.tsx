"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useState } from "react";

function CopyIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

export function HeroSection() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText("npm install hui");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#4f46e5] via-[#7c3aed] to-[#ec4899]">
      {/* Animated floating blobs */}
      <motion.div
        className="absolute top-[10%] left-[10%] w-72 h-72 rounded-full bg-white/20 blur-3xl"
        animate={{ y: [0, -20, 0], x: [0, 10, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[15%] right-[10%] w-96 h-96 rounded-full bg-pink-300/30 blur-3xl"
        animate={{ y: [0, 20, 0], x: [0, -15, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-[40%] right-[30%] w-64 h-64 rounded-full bg-violet-400/20 blur-3xl"
        animate={{ y: [0, -15, 0], x: [0, -10, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[30%] left-[25%] w-48 h-48 rounded-full bg-indigo-300/25 blur-3xl"
        animate={{ y: [0, 25, 0], x: [0, 12, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 py-12 sm:py-16">
        {/* Pill badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8 inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 px-5 py-2 text-sm font-medium text-white"
        >
          <span>✨</span>
          <span>Open Source React UI Library</span>
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black text-white tracking-tight"
        >
          HUI
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 max-w-2xl text-lg sm:text-xl md:text-2xl text-white/80 leading-relaxed"
        >
          A creative, modern, fully customizable React UI library
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-10 flex flex-col items-center gap-5"
        >
          <Link
            href="/components"
            className="inline-flex items-center justify-center rounded-xl bg-white text-[#4f46e5] px-8 py-4 text-lg font-semibold shadow-lg transition-all hover:scale-105 hover:shadow-xl w-full sm:w-auto"
          >
            Browse Components
          </Link>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-3 rounded-lg bg-black/20 backdrop-blur-md px-5 py-2.5 font-mono text-sm text-white/90 border border-white/10 transition-colors hover:bg-black/30 cursor-pointer"
          >
            <span>npm install hui</span>
            {copied ? (
              <CheckIcon className="shrink-0 text-emerald-300" />
            ) : (
              <CopyIcon className="shrink-0 opacity-60" />
            )}
          </button>
        </motion.div>
      </div>
    </section>
  );
}
