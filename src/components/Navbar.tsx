"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import ThemeToggle from "./ThemeToggle";
import ContactDropdown from "./ContactDropdown";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring" as const, stiffness: 300, damping: 30 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "py-4 glass border-b" : "py-6 bg-transparent border-transparent"
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 hover:scale-105 transition-transform">
          <img src="./images/dulla404-icon.svg" alt="DULLA.404 Logo" className="w-10 h-10 rounded-xl border border-accent/40 object-cover" />
          <span className="text-xl font-black tracking-tight font-mono hidden sm:block">
            <span className="text-accent">&lt;</span>DULLA.<span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-purple-600">404</span><span className="text-accent"> /&gt;</span>
          </span>
        </Link>
        
        <nav className="hidden md:flex gap-8">
          <Link href="#about" className="text-sm font-medium text-secondary hover:text-primary transition-colors">
            About
          </Link>
          <Link href="#experience" className="text-sm font-medium text-secondary hover:text-primary transition-colors">
            Experience
          </Link>
          <Link href="#projects" className="text-sm font-medium text-secondary hover:text-primary transition-colors">
            Projects
          </Link>
          <Link href="#education" className="text-sm font-medium text-secondary hover:text-primary transition-colors">
            Education
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          <ThemeToggle />
          <ContactDropdown 
            email="dulla2850@gmail.com" 
            buttonText="Let's Talk" 
            className="hidden md:flex !py-2 !px-5 !text-sm"
          />
        </div>
      </div>
    </motion.header>
  );
}
