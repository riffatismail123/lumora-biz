"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { FiMail, FiPhone } from "react-icons/fi";
import { FaWhatsapp, FaGithub } from "react-icons/fa";

const Silk = dynamic(() => import("@/components/Silk"), { ssr: false });

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });
  const [status, setStatus] = useState<{ success?: boolean; error?: string; previewUrl?: string } | null>(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      setStatus(data);
      if (data.success) setFormData({ name: "", email: "", phone: "", message: "" });
    } catch (err) {
      setStatus({ error: "Something went wrong. Try again." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative min-h-screen bg-linear-to-tr from-purple-900 via-indigo-900 to-black text-white overflow-hidden">
      {/* Silk Background */}
      <div className="absolute inset-0 -z-20">
        <Silk speed={3} noiseIntensity={0.6} />
      </div>

      <section className="max-w-6xl mx-auto px-6 pt-32 pb-20 grid md:grid-cols-2 gap-16 items-center">
        
        {/* Avatar & Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center md:items-start text-center md:text-left gap-6"
        >
          <img
          src="/contct.jpg"      // <-- use public folder
          alt="Contact Avatar - Lady with Scarf"
          className="w-64 h-64 object-cover rounded-full shadow-lg border-4 border-cyan-400"
           />

          <h2 className="text-4xl font-bold">Get in Touch</h2>
          <p className="text-white/80 max-w-md">
            We’d love to hear from you! Reach out via email, WhatsApp, or GitHub and we’ll respond promptly.
          </p>

          {/* Contact Icons */}
          <div className="flex gap-6 mt-4 text-3xl text-cyan-400">
            <a
              href="mailto:riffatismail1@gmail.com"
              aria-label="Email Riffat Ismail"
              title="Email Riffat Ismail"
              className="hover:text-pink-400 transition-colors"
            >
              <FiMail />
            </a>
            <a
              href="https://wa.me/03485113661"
              aria-label="WhatsApp Riffat Ismail"
              title="WhatsApp Riffat Ismail"
              className="hover:text-green-400 transition-colors"
            >
              <FaWhatsapp />
            </a>
            <a
              href="https://github.com/riffatismail"
              aria-label="GitHub Riffat Ismail"
              title="GitHub Riffat Ismail"
              className="hover:text-purple-400 transition-colors"
            >
              <FaGithub />
            </a>
            <a
              href="tel:+92-348-5113661"
              aria-label="Call Riffat Ismail"
              title="Call Riffat Ismail"
              className="hover:text-yellow-400 transition-colors"
            >
              <FiPhone />
            </a>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col gap-4 bg-white/5 p-8 rounded-2xl shadow-lg backdrop-blur-md"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            className="p-3 rounded-lg bg-black/30 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-cyan-400"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            className="p-3 rounded-lg bg-black/30 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-cyan-400"
            required
          />
          <input
            type="text"
            name="phone"
            placeholder="Phone (optional)"
            value={formData.phone}
            onChange={handleChange}
            className="p-3 rounded-lg bg-black/30 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-cyan-400"
          />
          <textarea
            name="message"
            placeholder="Your Message"
            rows={5}
            value={formData.message}
            onChange={handleChange}
            className="p-3 rounded-lg bg-black/30 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-cyan-400"
            required
          />
          <button
            type="submit"
            disabled={loading}
            className="relative group overflow-hidden px-6 py-3 mt-2 font-medium rounded-xl bg-linear-to-r from-cyan-400 via-purple-500 to-pink-500 text-black transition-transform hover:scale-105"
          >
            <span className="absolute inset-0 w-full h-full bg-linear-to-r from-pink-500 via-purple-400 to-cyan-500 transform -translate-x-full group-hover:translate-x-0 transition-transform"></span>
            <span className="relative z-10">{loading ? "Sending..." : "Send Message"}</span>
          </button>

          {/* Status Message */}
          {status?.error && <p className="text-red-400 mt-2">{status.error}</p>}
          {status?.success && (
            <p className="text-green-400 mt-2">
              Message sent successfully!
              {status.previewUrl && (
                <span>
                  {" "}Preview (dev only): <a href={status.previewUrl} className="underline">{status.previewUrl}</a>
                </span>
              )}
            </p>
          )}
        </motion.form>
      </section>
    </main>
  );
}
