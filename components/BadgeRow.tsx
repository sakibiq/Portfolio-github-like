import SectionCard from "./SectionCard";
import { badges, BadgeStyle } from "@/lib/data";

const styleMap: Record<BadgeStyle, { bg: string; color: string; border: string }> = {
  blue:   { bg: "rgba(88,166,255,0.12)",   color: "#58a6ff", border: "rgba(88,166,255,0.3)" },
  green:  { bg: "rgba(63,185,80,0.12)",    color: "#3fb950", border: "rgba(63,185,80,0.3)" },
  orange: { bg: "rgba(240,136,62,0.12)",   color: "#f0883e", border: "rgba(240,136,62,0.3)" },
  yellow: { bg: "rgba(227,179,65,0.12)",   color: "#e3b341", border: "rgba(227,179,65,0.3)" },
  purple: { bg: "rgba(188,140,255,0.12)",  color: "#bc8cff", border: "rgba(188,140,255,0.3)" },
  pink:   { bg: "rgba(247,120,186,0.12)",  color: "#f778ba", border: "rgba(247,120,186,0.3)" },
};

export default function BadgeRow() {
  return (
    <SectionCard title="📘 Tech Stack:" delay={0.1}>
      <div className="flex flex-wrap gap-2">
        {badges.map((b) => {
          const s = styleMap[b.style];
          return (
            <span
              key={b.label}
              className="badge-item px-2.5 py-1 rounded-md text-xs cursor-default"
              style={{
                background: s.bg,
                color: s.color,
                border: `1px solid ${s.border}`,
                fontFamily: "JetBrains Mono, monospace",
              }}
            >
              {b.label}
            </span>
          );
        })}
      </div>
    </SectionCard>
  );
}
