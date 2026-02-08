"use client";

import Link from "next/link";
import { navItems } from "@/lib/nav";
import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 w-full z-50 backdrop-blur-md bg-black/70 border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2">
          {/* Stylish Logo */}
          <div className="w-8 h-8 rounded-full bg-linear-to-tr from-cyan-400 via-purple-500 to-pink-500 animate-pulse"></div>
          <span className="text-xl md:text-2xl font-bold text-cyan-400 hover:text-pink-400 transition-all">
            Riffat Ismail
          </span>
        </Link>

        <div className="flex gap-6">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className=" text-cyan-400 hover:text-purple-400 transition-colors font-medium"
            >
              {item.name}
            </Link>
          ))}
        </div>
      </div>
    </motion.nav>
  );
}
