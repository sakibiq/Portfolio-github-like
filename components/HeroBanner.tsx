"use client";
import { motion } from "framer-motion";

export default function HeroBanner() {
  return (
    <motion.div
      className="rounded-xl overflow-hidden"
      style={{ background: "var(--bg2)", border: "1px solid var(--border)" }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
    >
      {/* Banner */}
      <div
        className="relative flex items-center justify-center"
        style={{
          height: 140,
          background: `
            linear-gradient(180deg, rgba(13,17,23,0.3) 0%, rgba(13,17,23,0.75) 100%),
            repeating-linear-gradient(90deg, rgba(88,166,255,0.07) 0, rgba(88,166,255,0.07) 1px, transparent 1px, transparent 60px),
            repeating-linear-gradient(0deg, rgba(88,166,255,0.07) 0, rgba(88,166,255,0.07) 1px, transparent 1px, transparent 60px),
            linear-gradient(135deg, #0d1117 0%, #1a1f2e 50%, #0d1117 100%)
          `,
        }}
      >
        <span style={{ fontSize: 11, color: "rgba(88,166,255,0.5)", letterSpacing: "0.3em", fontFamily: "JetBrains Mono, monospace" }}>
          // portfolio.init()
        </span>
        <div className="cyber-line absolute bottom-0 left-0 right-0" />
      </div>

      {/* Body */}
      <div className="p-6">
        <h2
          className="text-2xl font-black mb-4"
          style={{
            fontFamily: "Syne, sans-serif",
            background: "linear-gradient(90deg, var(--text) 55%, var(--blue))",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          Namaste 🙏 I&apos;m Joshua Thadi
        </h2>

        <div
          className="mb-4 rounded"
          style={{ height: 2, background: "linear-gradient(90deg, var(--blue), var(--purple), transparent)" }}
        />

        <p className="text-xs leading-relaxed max-w-2xl" style={{ color: "var(--text2)", lineHeight: 1.9 }}>
          A{" "}
          <span style={{ color: "var(--blue)" }}>Computer Science</span> enthusiast driven by curiosity and a relentless
          desire to understand systems at their core. I&apos;m drawn to the intersection of{" "}
          <span style={{ color: "var(--green)" }}>Artificial Intelligence</span> and{" "}
          <span style={{ color: "var(--purple)" }}>Machine Learning</span> — believing that software, when crafted with
          intention, can reshape how we perceive reality.
          <br />
          <br />I write code not just to solve problems, but to{" "}
          <span style={{ color: "var(--orange)" }}>unravel the unknown</span>. A lifelong learner navigating the deep
          corridors of Data Science, Automation, and Blockchain — always thinking long-term, always building toward
          something greater.
        </p>
      </div>
    </motion.div>
  );
}
