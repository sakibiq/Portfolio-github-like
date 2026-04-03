"use client";
import SectionCard from "./SectionCard";
import { githubStats, languages } from "@/lib/data";

export default function GithubStats() {
  const rows = [
    { label: "⭐ Total Stars",     val: githubStats.totalStars,   color: "var(--yellow)" },
    { label: "🔥 Total Commits",   val: githubStats.totalCommits, color: "var(--green)" },
    { label: "🔀 Total PRs",       val: githubStats.totalPRs,     color: "var(--blue)" },
    { label: "🐛 Total Issues",    val: githubStats.totalIssues,  color: "var(--red)" },
    { label: "🌍 Contributed To",  val: `${githubStats.contributedTo} repos`, color: "var(--purple)" },
  ];

  return (
    <SectionCard title="🪴 Github Status" delay={0.15}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {/* Overall stats */}
        <div className="rounded-xl p-4 flex flex-col gap-1" style={{ background: "var(--bg3)", border: "1px solid var(--border)" }}>
          <p style={{ fontSize: 10, color: "var(--text3)", textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: 8 }}>
            // overall stats
          </p>
          {rows.map((r) => (
            <div
              key={r.label}
              className="flex justify-between items-center py-1"
              style={{ borderBottom: "1px solid var(--border)" }}
            >
              <span style={{ fontSize: 11.5, color: "var(--text2)" }}>{r.label}</span>
              <span style={{ fontSize: 12, fontWeight: 700, color: r.color, fontFamily: "Syne, sans-serif" }}>
                {r.val}
              </span>
            </div>
          ))}
        </div>

        {/* Languages */}
        <div className="rounded-xl p-4" style={{ background: "var(--bg3)", border: "1px solid var(--border)" }}>
          <p style={{ fontSize: 10, color: "var(--text3)", textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: 12 }}>
            // most used languages
          </p>
          <div className="flex flex-col gap-3">
            {languages.map((l) => (
              <div key={l.name}>
                <div className="flex justify-between mb-1">
                  <span style={{ fontSize: 11.5, color: "var(--text2)" }}>{l.name}</span>
                  <span style={{ fontSize: 11, color: "var(--text3)" }}>{l.pct}%</span>
                </div>
                <div style={{ height: 4, borderRadius: 4, background: "var(--bg2)", overflow: "hidden" }}>
                  <div
                    className="lang-bar-fill h-full rounded"
                    style={{ width: `${l.pct}%`, background: l.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionCard>
  );
}
