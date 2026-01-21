"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Code,
  Terminal,
  Globe,
  Plus,
  Activity,
} from "lucide-react";

export default function MainBody({ ratesData }) {
  const usdRate = ratesData?.rates?.USD || "0.0000";
  const eurRate = ratesData?.rates?.EUR || "0.0000";
  const syncTime = ratesData?.last_update || "Connecting...";
  const Site_name = "DINARISTA";
  const name_lc = Site_name.toLowerCase()
  console.log(name_lc)
  const apiSnippet = {
    status: "success",
    rates: { USD: usdRate, EUR: eurRate },
    timestamp: ratesData?.timestamp || Date.now(),
  };

  return (
    <main className="py-16 relative">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-16 border-b border-white/10 pb-6">
          <div className="flex items-center gap-3">
            <Activity size={14} className="text-green-500 animate-pulse" />
            <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-white/50">
              Direct Protocol: CBL Exchange
            </span>
          </div>
          <div className="text-[10px] font-mono text-white/20 uppercase tracking-widest">
            Last Sync: {syncTime}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-8 bg-[#080808] border border-white/10 p-10 md:p-16 group relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
              <Globe size={200} />
            </div>

            <div className="relative z-10 flex flex-col h-full justify-between">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-[0.4em] text-white/30 mb-4 block">
                    Primary Currency
                  </span>
                  <h3 className="font-playfair text-7xl md:text-9xl font-black tracking-tighter">
                    USD
                    <span className="text-2xl font-light text-white/10 ml-6 italic">
                      LYD
                    </span>
                  </h3>
                </div>
                <div className="bg-white p-4 text-black group-hover:rotate-45 transition-transform duration-500">
                  <ArrowUpRight size={32} />
                </div>
              </div>

              <div className="mt-24">
                <span className="font-playfair text-[130px] md:text-[180px] leading-none font-bold tracking-tighter italic block">
                  {usdRate}
                </span>
              </div>
            </div>
          </motion.div>

          <div className="md:col-span-4 flex flex-col gap-8">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white/[0.02] border border-white/10 p-10 flex-1 group hover:bg-white/[0.04] transition-colors"
            >
              <div className="flex justify-between items-start mb-12">
                <span className="text-[11px] font-mono uppercase tracking-[0.4em] text-white/30">
                  European Euro
                </span>
                <div className="w-10 h-[1px] bg-white/20 group-hover:w-16 transition-all" />
              </div>
              <div className="font-playfair text-7xl font-bold mb-2">
                {eurRate}
              </div>
              <span className="text-xs font-mono text-white/20">EUR/LYD</span>
            </motion.div>

            <div className="border border-dashed border-white/10 p-10 flex flex-col items-center justify-center text-center bg-white/[0.01]">
              <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center mb-6 text-white/20">
                <Plus size={20} />
              </div>
              <h4 className="text-[10px] font-mono uppercase tracking-[0.4em] text-white/40 leading-relaxed">
                More <br /> Coming Soon...
              </h4>
            </div>
          </div>
        </div>

        <section className="max-w-5xl mx-auto">
          <div className="flex items-center gap-8 mb-16">
            <h5 className="font-playfair text-3xl italic text-white/80">
              API Documentation
            </h5>
            <div className="h-[1px] flex-1 bg-gradient-to-r from-white/20 to-transparent" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div className="space-y-6">
              <div className="flex items-center gap-3 text-blue-400">
                <Code size={18} />
                <span className="text-xs font-mono uppercase tracking-widest font-bold">
                  Public Endpoint
                </span>
              </div>
              <div className="bg-[#0a0a0a] border border-white/10 p-6 font-mono text-sm text-white/60">
                GET dinarista.vercel.app/api/price
              </div>
              <p className="text-sm text-white/40 leading-relaxed italic font-serif">
                Integrate real-time Libyan market data directly into your
                applications with our minimalist REST interface.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-3 text-purple-400">
                <Terminal size={18} />
                <span className="text-xs font-mono uppercase tracking-widest font-bold">
                  Response Object
                </span>
              </div>
              <pre className="bg-[#0a0a0a] border border-white/10 p-6 text-[12px] font-mono text-white/30 overflow-x-auto">
                {JSON.stringify(apiSnippet, null, 2)}
              </pre>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
