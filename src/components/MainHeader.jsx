"use client";

import React from "react";
import { motion } from "framer-motion";

export default function MainHeader() {
 
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <header className="w-full pt-8 pb-6 border-b border-white/10">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center justify-center text-center">
          
         
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3 text-[10px] md:text-xs font-mono text-white/40 uppercase tracking-[0.2em] mb-2"
          >
            <span>{today}</span>
            <span className="w-1 h-1 bg-white/40 rounded-full"></span>
            <span>Vol. 1</span>
          </motion.div>

         
          <motion.h1
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className="font-playfair text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-white leading-none"
          >
            DINARISTA
          </motion.h1>

          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="w-full max-w-md mt-4 border-t border-white/20 pt-2"
          >
            <p className="text-sm text-white/60 font-serif italic">
              The daily financial digest for Libya
            </p>
          </motion.div>
        </div>
      </div>
    </header>
  );
}