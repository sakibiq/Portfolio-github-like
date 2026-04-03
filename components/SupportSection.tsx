"use client";
import { motion } from "framer-motion";

export default function SupportSection() {
  return (
    <motion.div
      className="rounded-xl p-8 text-center"
      style={{ background: "var(--bg2)", border: "1px solid var(--border)" }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, ease: "easeOut" }}
    >
      <h3
        className="text-lg font-black mb-2"
        style={{ fontFamily: "Syne, sans-serif", color: "var(--text)" }}
      >
        Support Me ☕
      </h3>
      <p className="text-xs mb-6" style={{ color: "var(--text2)" }}>
        If my work has helped you, consider buying me a coffee — it keeps the phantom coding!
      </p>
      <a
        href="https://www.buymeacoffee.com"
        target="_blank"
        rel="noopener noreferrer"
        className="coffee-btn inline-block px-6 py-3 rounded-xl text-sm font-bold no-underline"
        style={{
          background: "var(--yellow)",
          color: "#1a0e00",
          fontFamily: "Syne, sans-serif",
        }}
      >
        ☕ Buy me a coffee
      </a>
    </motion.div>
  );
}
