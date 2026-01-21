"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowDownRight } from "lucide-react";

export default function MainHero() {
  return (
    <section className="py-16 md:py-24 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          
      
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="flex items-center gap-2 mb-4 text-white/50"
            >
              <ArrowDownRight size={18} />
              <span className="text-xs uppercase tracking-widest font-mono">Market Insights</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-playfair text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.1] text-white"
            >
              The most <span className="italic font-normal text-white/70 underline decoration-1 underline-offset-8">accurate</span> Look at the official Libyan exchange rate.
            </motion.h2>
          </div>

      
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="md:max-w-[280px] text-right"
          >
            <p className="text-sm md:text-base leading-relaxed text-white/50 font-light border-r-2 border-white/20 pr-4 italic">
              "In a volatile economy, clarity is your only leverage. We provide the numbers, you make the moves."
            </p>
          </motion.div>

        </div>

        <motion.div 
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.5, delay: 0.3 }}
          className="w-full h-[1px] bg-gradient-to-r from-white/20 via-white/5 to-transparent mt-12"
        />
      </div>
    </section>
  );
}
