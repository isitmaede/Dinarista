"use client";

import React, { useState, useEffect } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import MainHeader from "@/components/MainHeader";
import MainHero from "@/components/MainHero";
import MainBody from "@/components/MainBody";
import MainFooter from "@/components/MainFooter";

export default function Home() {
  const [ratesData, setRatesData] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchMarketData = async () => {
      try {
        const response = await axios.get("/api/price");
        setRatesData(response.data);
      } catch (err) {
        setError(true);
      }
    };

    fetchMarketData();
    const interval = setInterval(fetchMarketData, 300000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] text-[#e1e1e1] selection:bg-white selection:text-black">
      <AnimatePresence mode="wait">
        {!ratesData && !error ? (
          <motion.div
            key="loader"
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#050505] flex items-center justify-center"
          >
            <div className="flex flex-col items-center gap-4">
              <span className="font-playfair text-2xl italic tracking-[0.5em] animate-pulse">
                DINARISTA
              </span>
              <div className="h-[1px] w-24 bg-white/10 overflow-hidden">
                <motion.div
                  initial={{ x: "-100%" }}
                  animate={{ x: "100%" }}
                  transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                  className="h-full w-full bg-white/40"
                />
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <MainHeader />
            <MainHero />
            <MainBody ratesData={ratesData} />
            <MainFooter />
          </motion.div>
        )}
      </AnimatePresence>

      {error && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50">
          <div className="bg-red-500/10 border border-red-500/20 px-6 py-2 backdrop-blur-xl">
            <p className="text-[10px] font-mono text-red-400 uppercase tracking-widest">
              Status: Connection_Timeout / Re-establishing...
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
