"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import Link from "next/link";

const Silk = dynamic(() => import("@/components/Silk"), { ssr: false });

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-black text-white">
      
      {/* Silk Background */}
      <div className="absolute inset-0 -z-20">
        <Silk speed={4} noiseIntensity={0.6} />
      </div>
      <div className="absolute inset-0 -z-10 bg-linear-to-tr from-purple-900 via-indigo-900 to-black opacity-70" />

      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="flex flex-col items-center justify-center text-center min-h-screen px-6 pt-24"
      >
        <h1 className="text-3xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-linear-to-r from-cyan-400 via-purple-500 to-pink-500">
          Grow Your Business With
        </h1>
         <h2 className="text-5xl md:text-7xl font-extrabold bg-clip-text text-transparent bg-linear-to-r from-cyan-400 via-purple-500 to-pink-500">
           Lumora-Biz
        </h2>

        <p className="mt-6 max-w-3xl text-white/80 text-lg">
          We help brands convert visitors into loyal clients through stunning design, persuasive copy, and smooth digital experiences.
        </p>

        <div className="mt-10 flex gap-6">
          <Link
            href="/services"
            className="px-6 py-3 font-medium rounded-xl relative group overflow-hidden text-black bg-cyan-400 transition-all"
          >
            <span className="absolute inset-0 w-full h-full bg-linear-to-r from-pink-500 via-purple-400 to-cyan-500 transform -translate-x-full group-hover:translate-x-0 transition-transform"></span>
            <span className="relative z-10">Our Services</span>
          </Link>

          <Link
            href="/contact"
            className="px-6 py-3 font-medium rounded-xl relative group overflow-hidden text-black bg-purple-500 transition-all"
          >
            <span className="absolute inset-0 w-full h-full bg-linear-to-r from-cyan-400 via-pink-500 to-purple-400 transform -translate-x-full group-hover:translate-x-0 transition-transform"></span>
            <span className="relative z-10">Get in Touch</span>
          </Link>
        </div>
      </motion.div>
    </main>
  );
}
