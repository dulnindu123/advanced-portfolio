"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen() {
  const [loading, setLoading] = useState(true);
  const [logs, setLogs] = useState<string[]>([]);
  const [progress, setProgress] = useState(0);

  const bootLogs = [
    "Initializing kernel...",
    "Loading assets/images/profile.png",
    "Fetching technical_arsenal.json",
    "Configuring twilight_mode_v3",
    "Connecting to neural_network_api",
    "Booting system_ui.sh",
    "Ready."
  ];

  useEffect(() => {
    if (typeof window !== "undefined" && sessionStorage.getItem("dulla404_booted")) {
      setLoading(false);
      return;
    }

    // Sequence the logs quickly
    const logTimers = bootLogs.map((log, index) =>
      setTimeout(() => {
        setLogs(prev => [...prev, log]);
      }, index * 55)
    );

    // Snappy progress bar (~0.5s total)
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          sessionStorage.setItem("dulla404_booted", "1");
          setTimeout(() => setLoading(false), 120);
          return 100;
        }
        return Math.min(100, prev + 5);
      });
    }, 20);

    return () => {
      clearInterval(interval);
      logTimers.forEach(clearTimeout);
    };
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.3, ease: "easeOut" }
          }}
          onClick={() => setLoading(false)}
          className="fixed inset-0 z-[200] bg-[#050505] flex flex-col items-center justify-center font-mono overflow-hidden cursor-pointer"
        >
          {/* Animated Background Grid */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:40px_40px]"></div>
          
          {/* Top-Left Logs */}
          <div className="absolute top-10 left-10 hidden md:block">
            {logs.map((log, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-[10px] text-accent/60 mb-1"
              >
                <span className="text-secondary mr-2">[{new Date().toLocaleTimeString()}]</span>
                {log}
              </motion.div>
            ))}
          </div>

          {/* Center 3D Logo */}
          <div className="relative z-10 text-center px-4" style={{ perspective: "1000px" }}>
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{
                opacity: 1,
                scale: 1,
                rotateY: [-18, 18, -18],
                rotateX: [4, -4, 4],
              }}
              transition={{
                opacity: { duration: 0.4 },
                scale: { duration: 0.4 },
                rotateY: { duration: 4.5, repeat: Infinity, ease: "easeInOut" },
                rotateX: { duration: 3.5, repeat: Infinity, ease: "easeInOut" },
              }}
              style={{ transformStyle: "preserve-3d" }}
              className="mb-8 inline-block"
            >
              <div className="relative font-mono font-black text-3xl sm:text-5xl md:text-6xl tracking-tight whitespace-nowrap" style={{ transformStyle: "preserve-3d" }}>
                {Array.from({ length: 14 }, (_, idx) => {
                  const z = -(14 - idx);
                  return (
                    <span
                      key={idx}
                      aria-hidden="true"
                      className="absolute inset-0 flex items-center justify-center select-none pointer-events-none"
                      style={{ transform: `translateZ(${z}px)` }}
                    >
                      <span className="text-[#1d3f8f]">&lt;</span>
                      <span className="text-[#2b3a6b]">DULLA.</span>
                      <span className="text-[#4a1a8a]">404</span>
                      <span className="text-[#1d3f8f] ml-[0.28em]">/&gt;</span>
                    </span>
                  );
                })}
                <span className="relative flex items-center justify-center" style={{ transform: "translateZ(0px)" }}>
                  <span className="text-accent">&lt;</span>
                  <span className="text-white">DULLA.</span>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600">404</span>
                  <span className="text-accent ml-[0.28em]">/&gt;</span>
                </span>
              </div>
              <div
                className="text-slate-400 text-[10px] sm:text-xs tracking-[0.35em] uppercase mt-4"
                style={{ transform: "translateZ(18px)" }}
              >
                Full-Stack • IoT • AI
              </div>
            </motion.div>

            {/* Progress Container */}
            <div className="w-64 h-1 bg-white/5 rounded-full relative overflow-hidden mx-auto">
              <motion.div 
                className="absolute inset-0 bg-accent"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="mt-4 text-[10px] text-secondary tracking-widest">{progress}% COMPLETE</div>
          </div>

          {/* Bottom Branding */}
          <div className="absolute bottom-10 text-white/20 text-[10px] tracking-widest">
            PORTFOLIO OS v3.0.0
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
