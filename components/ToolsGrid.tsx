import SectionCard from "./SectionCard";
import { tools } from "@/lib/data";

export default function ToolsGrid() {
  return (
    <SectionCard title="🧩 Languages & tools I have placed my hands on" delay={0.1}>
      <div
        className="grid gap-2"
        style={{ gridTemplateColumns: "repeat(auto-fill, minmax(72px, 1fr))" }}
      >
        {tools.map((t) => (
          <div
            key={t.label}
            className="tool-card rounded-xl text-center py-3 px-1 cursor-default"
            style={{ background: "var(--bg3)", border: "1px solid var(--border)" }}
          >
            <span className="block text-2xl mb-1">{t.icon}</span>
            <span style={{ fontSize: 9.5, color: "var(--text3)" }}>{t.label}</span>
          </div>
        ))}
      </div>
    </SectionCard>
  );
}
