"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <main className="relative min-h-screen bg-linear-to-tr from-indigo-900 via-purple-900 to-black text-white py-24 px-6">
      {/* Large Logo */}
      <div className="flex justify-center mb-16">
       <img
      src="/logo.png"       
      alt="Lumora-Biz Logo"
      className="w-48 h-48 object-cover rounded-full shadow-2xl border-4 border-cyan-400"
      />

      </div>

      {/* About Heading */}
      <motion.h1
        className="text-5xl md:text-6xl font-extrabold text-center mb-12"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        About Lumora-Biz
      </motion.h1>

      {/* About Description */}
      <motion.p
        className="max-w-4xl mx-auto text-center text-lg md:text-xl text-white/80 mb-16 leading-relaxed"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        At <span className="font-bold text-cyan-400">Lumora-Biz</span>, we help businesses shine online. 
        Our mission is to combine stunning design, smart development, and powerful marketing strategies 
        to create a digital presence that attracts customers and builds trust. Whether you need a modern website, 
        a brand refresh, or optimized online visibility, we make sure your business stands out.
      </motion.p>

      {/* Team / Core Values */}
      <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        <motion.div
          className="bg-white/5 rounded-2xl p-6 shadow-lg hover:scale-105 transition-transform"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          <h3 className="text-xl font-bold mb-2 text-cyan-400">Our Mission</h3>
          <p className="text-white/80">
            To elevate businesses by creating captivating online experiences that convert visitors into loyal customers.
          </p>
        </motion.div>

        <motion.div
          className="bg-white/5 rounded-2xl p-6 shadow-lg hover:scale-105 transition-transform"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <h3 className="text-xl font-bold mb-2 text-cyan-400">Our Vision</h3>
          <p className="text-white/80">
            To be a trusted partner for businesses worldwide, delivering growth, innovation, and visual excellence.
          </p>
        </motion.div>

        <motion.div
          className="bg-white/5 rounded-2xl p-6 shadow-lg hover:scale-105 transition-transform"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <h3 className="text-xl font-bold mb-2 text-cyan-400">Our Values</h3>
          <p className="text-white/80">
            Creativity, clarity, and commitment to results. We focus on making your business stand out with confidence.
          </p>
        </motion.div>
      </div>
    </main>
  );
}
