"use client";

import React from "react";
import { motion } from "framer-motion";

export default function MainFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full pt-20 pb-10 mt-20 border-t border-white/5">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center justify-center space-y-8">
          
         
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="text-center"
          >
            <h2 className="font-playfair text-3xl font-black tracking-[0.3em] text-white/90">
              DINARISTA
            </h2>
            <p className="font-mono text-[10px] uppercase tracking-[0.5em] text-white/30 mt-2">
              Currency Edition • Libya
            </p>
          </motion.div>

        
          <div className="w-full flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/[0.03] gap-4">
            <p className="text-[10px] font-mono text-white/20 uppercase tracking-widest">
              © {currentYear} All Rights Reserved
            </p>
            
            <div className="flex gap-6">
              <span className="text-[10px] font-mono text-white/20 uppercase tracking-widest hover:text-white transition-colors cursor-pointer">
                Privacy
              </span>
              <span className="text-[10px] font-mono text-white/20 uppercase tracking-widest hover:text-white transition-colors cursor-pointer">
                Terms
              </span>
            </div>

            <p className="text-[10px] font-mono text-white/20 uppercase tracking-widest">
              Designed for Clarity
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}