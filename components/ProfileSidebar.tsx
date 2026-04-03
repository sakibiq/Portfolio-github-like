"use client";
import { motion } from "framer-motion";
import { profile } from "@/lib/data";

export default function ProfileSidebar() {
  return (
    <motion.aside
      className="flex flex-col gap-3"
      style={{ position: "sticky", top: 24 }}
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      {/* Profile Card */}
      <div
        className="flex flex-col items-center text-center rounded-xl p-5"
        style={{ background: "var(--bg2)", border: "1px solid var(--border)" }}
      >
        {/* Avatar */}
        <div className="relative mb-4">
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center text-2xl font-black text-white"
            style={{
              background: "linear-gradient(135deg, #1f6feb, #388bfd)",
              border: "3px solid var(--border)",
              boxShadow: "0 0 0 4px rgba(88,166,255,0.12)",
              fontFamily: "Syne, sans-serif",
            }}
          >
            MJ
          </div>
          <span
            className="absolute bottom-1 right-1 w-3.5 h-3.5 rounded-full status-pulse"
            style={{ background: "var(--green)", border: "2.5px solid var(--bg2)" }}
          />
        </div>

        <h1 className="text-lg font-black mb-1" style={{ fontFamily: "Syne, sans-serif", color: "var(--text)" }}>
          {profile.name}
        </h1>
        <p className="text-xs mb-1" style={{ color: "var(--blue)" }}>{profile.username} · Full Stack Dev</p>
        <span
          className="text-xs px-2 py-0.5 rounded-full inline-block mb-3"
          style={{ color: "var(--text3)", background: "var(--bg3)", border: "1px solid var(--border)" }}
        >
          {profile.pronouns}
        </span>

        <p
          className="text-xs text-left leading-relaxed mb-4 italic pl-3"
          style={{
            color: "var(--text2)",
            borderLeft: "2px solid var(--purple)",
            whiteSpace: "pre-line",
          }}
        >
          {profile.tagline}
        </p>

        {/* Meta */}
        <div
          className="w-full flex flex-col gap-1.5 text-left pt-3 mb-3"
          style={{ borderTop: "1px solid var(--border)" }}
        >
          {[
            { icon: "📍", text: profile.location },
            { icon: "🕐", text: profile.timezone },
            { icon: "✉️", text: profile.email, href: `mailto:${profile.email}` },
            { icon: "🐙", text: "github.com/MASTERJUDAH", href: profile.github },
            { icon: "💼", text: "linkedin.com/in/joshuathadi", href: profile.linkedin },
          ].map((m) =>
            m.href ? (
              <a
                key={m.icon}
                href={m.href}
                className="flex items-center gap-2 text-xs hover:underline"
                style={{ color: "var(--blue)" }}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>{m.icon}</span>
                <span className="truncate">{m.text}</span>
              </a>
            ) : (
              <div key={m.icon} className="flex items-center gap-2 text-xs" style={{ color: "var(--text2)" }}>
                <span>{m.icon}</span>
                <span>{m.text}</span>
              </div>
            )
          )}
        </div>

        <button
          className="edit-btn w-full py-1.5 rounded-lg text-xs"
          style={{ border: "1px solid var(--border)", background: "var(--bg3)", color: "var(--text2)", fontFamily: "inherit" }}
        >
          ✏ Edit profile
        </button>
      </div>

      {/* Stats Pills */}
      <div className="grid grid-cols-3 gap-2">
        {[
          { num: profile.stats.views, label: "Views",     color: "var(--blue)" },
          { num: profile.stats.stars, label: "Stars",     color: "var(--yellow)" },
          { num: profile.stats.followers, label: "Followers", color: "var(--green)" },
        ].map((s) => (
          <div
            key={s.label}
            className="rounded-lg p-2.5 text-center"
            style={{ background: "var(--bg2)", border: "1px solid var(--border)" }}
          >
            <span className="block text-base font-bold" style={{ fontFamily: "Syne, sans-serif", color: s.color }}>
              {s.num}
            </span>
            <span className="block mt-0.5" style={{ fontSize: 9, color: "var(--text3)" }}>{s.label}</span>
          </div>
        ))}
      </div>

      {/* Connect */}
      <div
        className="rounded-xl p-3 flex flex-wrap gap-2 justify-center"
        style={{ background: "var(--bg2)", border: "1px solid var(--border)" }}
      >
        <p className="w-full text-center mb-1" style={{ fontSize: 10, color: "var(--text3)", letterSpacing: "0.1em" }}>
          🎧 Connect me
        </p>
        {[
          { label: "✉", title: "Gmail",    href: `mailto:${profile.email}`, bg: "#ea4335" },
          { label: "in", title: "LinkedIn", href: profile.linkedin,         bg: "#0a66c2" },
          { label: "⌥",  title: "GitHub",   href: profile.github,           bg: "#333" },
          { label: "♪",  title: "Spotify",  href: profile.spotify,          bg: "#1db954" },
          { label: "▶",  title: "YouTube",  href: profile.youtube,          bg: "#ff0000" },
        ].map((c) => (
          <a
            key={c.title}
            href={c.href}
            title={c.title}
            target="_blank"
            rel="noopener noreferrer"
            className="connect-tile w-11 h-11 rounded-xl flex items-center justify-center text-white text-lg font-bold no-underline"
            style={{ background: c.bg, border: "1px solid rgba(255,255,255,0.1)" }}
          >
            {c.label}
          </a>
        ))}
      </div>
    </motion.aside>
  );
}
