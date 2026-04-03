import SectionCard from "./SectionCard";
import { repos } from "@/lib/data";

export default function RepoCards() {
  return (
    <SectionCard title="⭐ Best Repositories" delay={0.1}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {repos.map((r) => (
          <a
            key={r.name}
            href={r.url}
            target="_blank"
            rel="noopener noreferrer"
            className="repo-card relative rounded-xl p-4 block no-underline"
            style={{ background: "var(--bg3)", border: "1px solid var(--border)" }}
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="text-sm">{r.icon}</span>
              <span
                className="text-sm font-bold"
                style={{ fontFamily: "Syne, sans-serif", color: "var(--blue)" }}
              >
                {r.name}
              </span>
            </div>
            <p className="text-xs leading-relaxed mb-4" style={{ color: "var(--text2)" }}>
              {r.desc}
            </p>
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5 text-xs" style={{ color: "var(--text2)" }}>
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ background: r.langColor, display: "inline-block" }}
                />
                {r.lang}
              </span>
              <span className="flex items-center gap-1 text-xs" style={{ color: "var(--text3)" }}>
                ⭐ {r.stars}
              </span>
              <span className="flex items-center gap-1 text-xs" style={{ color: "var(--text3)" }}>
                🍴 {r.forks}
              </span>
            </div>
          </a>
        ))}
      </div>
    </SectionCard>
  );
}
