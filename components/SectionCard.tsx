"use client";
import { motion } from "framer-motion";
import { ReactNode } from "react";

interface SectionCardProps {
  title: string;
  children: ReactNode;
  delay?: number;
}

export default function SectionCard({ title, children, delay = 0 }: SectionCardProps) {
  return (
    <motion.div
      className="rounded-xl p-5 md:p-6"
      style={{ background: "var(--bg2)", border: "1px solid var(--border)" }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay, ease: "easeOut" }}
    >
      <h3
        className="text-sm font-bold mb-3 flex items-center gap-2"
        style={{ fontFamily: "Syne, sans-serif", color: "var(--text)" }}
      >
        {title}
      </h3>
      <div style={{ height: 1, background: "var(--border)", marginBottom: 16 }} />
      {children}
    </motion.div>
  );
}
