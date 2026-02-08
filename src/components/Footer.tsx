"use client";

import { FaGithub, FaWhatsapp, FaEnvelope, FaPhone, FaLinkedin } from "react-icons/fa";
import { motion } from "framer-motion";

export default function FooterMarquee() {
  // Add all icons here
  const icons = [
    { icon: <FaGithub size={40} />, link: "https://github.com/riffatismail23", title: "GitHub" },
    { icon: <FaEnvelope size={40} />, link: "mailto:youremail@example.com", title: "Email" },
    { icon: <FaWhatsapp size={40} />, link: "https://wa.me/03485113661", title: "WhatsApp" },
    { icon: <FaPhone size={40} />, link: "tel:+923485113661", title: "Phone" },
    { icon: <FaLinkedin size={40} />, link: "https://www.linkedin.com/in/riffatismail", title: "LinkedIn" },
  ];

  return (
    <footer className="relative w-full bg-linear-to-r from-purple-800 via-indigo-900 to-purple-800 py-8 overflow-hidden">
      <motion.div
        className="flex gap-8 items-center absolute top-1/2 -translate-y-1/2 whitespace-nowrap"
        animate={{ x: ["0%", "-100%"] }}
        transition={{ repeat: Infinity, duration: 50, ease: "linear" }}
      >
        {/* First copy of icons */}
        {icons.map((item, idx) => (
          <a
            key={idx}
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            title={item.title}
            className="text-white/90 hover:text-cyan-400 transition-colors"
          >
            {item.icon}
          </a>
        ))}

        {/* Repeat copy for smooth infinite scroll */}
        {icons.map((item, idx) => (
          <a
            key={"dup-" + idx}
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            title={item.title}
            className="text-white/90 hover:text-cyan-400 transition-colors"
          >
            {item.icon}
          </a>
        ))}
      </motion.div>
    </footer>
  );
}
