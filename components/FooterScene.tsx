"use client";
import { motion } from "framer-motion";

export default function FooterScene() {
  return (
    <motion.footer
      className="rounded-xl overflow-hidden"
      style={{ background: "var(--bg)", border: "1px solid var(--border)" }}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <div className="text-center pt-5 pb-0">
        <p style={{ fontSize: 11, color: "var(--text3)", letterSpacing: "0.08em", marginBottom: 20 }}>
          // thanks for visiting · MASTERJUDAH · 2024
        </p>
      </div>

      {/* SVG Scene */}
      <svg
        viewBox="0 0 900 220"
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: "100%", display: "block" }}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0d1117" />
            <stop offset="100%" stopColor="#1a1f2e" />
          </linearGradient>
          <linearGradient id="mtn" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#161b22" />
            <stop offset="100%" stopColor="#0d1117" />
          </linearGradient>
        </defs>

        {/* Sky */}
        <rect width="900" height="220" fill="url(#sky)" />

        {/* Stars */}
        {[
          [80,25,1.2,"#58a6ff",.8],[200,18,.8,"#fff",.6],[350,30,1,"#bc8cff",.7],
          [500,15,1.2,"#fff",.5],[650,22,.9,"#58a6ff",.8],[780,12,1,"#fff",.6],
          [820,35,.8,"#bc8cff",.7],[140,40,.7,"#fff",.5],[440,10,1.1,"#58a6ff",.6],
          [700,40,.8,"#fff",.7],[260,8,.9,"#e3b341",.5],[600,18,1,"#3fb950",.4],
        ].map(([cx,cy,r,fill,opacity], i) => (
          <circle key={i} cx={cx} cy={cy} r={r} fill={fill as string} opacity={opacity} />
        ))}

        {/* Moon */}
        <circle cx="820" cy="45" r="18" fill="#21262d" />
        <circle cx="811" cy="40" r="18" fill="#1a1f2e" />

        {/* Mountains */}
        <polygon points="0,180 150,60 300,180" fill="url(#mtn)" opacity=".6" />
        <polygon points="150,180 320,50 500,180" fill="url(#mtn)" opacity=".5" />
        <polygon points="400,180 600,70 780,180" fill="url(#mtn)" opacity=".6" />
        <polygon points="600,180 800,55 900,180" fill="url(#mtn)" opacity=".5" />

        {/* Ground */}
        <rect x="0" y="175" width="900" height="45" fill="#161b22" />

        {/* Torii Gate */}
        <rect x="415" y="90" width="8" height="90" fill="#f0883e" opacity=".9" />
        <rect x="477" y="90" width="8" height="90" fill="#f0883e" opacity=".9" />
        <rect x="405" y="88" width="90" height="10" rx="2" fill="#f0883e" opacity=".9" />
        <rect x="410" y="100" width="80" height="7" rx="2" fill="#e0722e" opacity=".8" />
        <rect x="412" y="108" width="76" height="5" rx="2" fill="#f0883e" opacity=".7" />

        {/* Lanterns */}
        <line x1="419" y1="120" x2="419" y2="108" stroke="#f0883e" strokeWidth="1" opacity=".5" />
        <rect x="413" y="120" width="12" height="16" rx="2" fill="#e3b341" opacity=".6" />
        <line x1="481" y1="120" x2="481" y2="108" stroke="#f0883e" strokeWidth="1" opacity=".5" />
        <rect x="475" y="120" width="12" height="16" rx="2" fill="#e3b341" opacity=".6" />

        {/* Trees left */}
        <rect x="337" y="178" width="6" height="22" fill="#30363d" />
        <ellipse cx="340" cy="155" rx="22" ry="35" fill="#21262d" />
        <ellipse cx="370" cy="162" rx="18" ry="28" fill="#1a1f2e" />

        {/* Trees right */}
        <rect x="557" y="178" width="6" height="22" fill="#30363d" />
        <ellipse cx="560" cy="155" rx="22" ry="35" fill="#21262d" />
        <ellipse cx="530" cy="162" rx="18" ry="28" fill="#1a1f2e" />

        {/* Stone path */}
        <polygon points="430,219 470,219 460,175 440,175" fill="#21262d" opacity=".6" />

        {/* Water */}
        <rect x="0" y="195" width="900" height="25" fill="#0d1117" opacity=".4" />
        <line x1="0" y1="196" x2="900" y2="196" stroke="#30363d" strokeWidth=".5" opacity=".5" />

        {/* Gate reflection glow */}
        <rect x="420" y="196" width="60" height="12" rx="3" fill="#f0883e" opacity=".06" />
      </svg>
    </motion.footer>
  );
}
