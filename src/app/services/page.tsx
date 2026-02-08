"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";

const Silk = dynamic(() => import("@/components/Silk"), { ssr: false });

const services = [
  {
    title: "Brand Promotion",
    desc: "Elevate your brand identity with stunning visuals and clear messaging.",
       img: "/brand-pr.jpeg", },
  {
    title: "Web Presence",
    desc: "Modern, responsive websites showcasing your products and services.",
    img: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Lead Conversion",
    desc: "Strategic CTAs and persuasive copy to turn visitors into paying clients.",
    img: "https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=800&q=80",
  },
];

export default function Services() {
  return (
    <main className="relative min-h-screen bg-linear-to-tr from-purple-900 via-indigo-900 to-black text-white">
      {/* Silk Background */}
      <div className="absolute inset-0 -z-10">
        <Silk speed={3} noiseIntensity={0.6} />
      </div>

      <section className="relative max-w-7xl mx-auto px-6 pt-32 pb-20 z-10">
        <motion.h2
          className="text-4xl font-bold text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Our Services
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-10">
          {services.map((s, idx) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: idx * 0.2 }}
              className="bg-white/5 rounded-2xl overflow-hidden shadow-lg hover:scale-105 transition-transform flex flex-col"
            >
              {/* Ensure image container has height */}
              <div className="w-full h-64 shrink-0">
                <img
                  src={s.img}
                  alt={s.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-xl font-bold mb-2">{s.title}</h3>
                <p className="text-white/80 flex-1">{s.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
}
