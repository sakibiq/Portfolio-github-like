import SectionCard from "./SectionCard";
import { aboutPoints } from "@/lib/data";

export default function AboutSection() {
  return (
    <SectionCard title="🌙 About Me" delay={0.1}>
      <div className="grid gap-5" style={{ gridTemplateColumns: "1fr auto" }}>
        <ul className="flex flex-col gap-3">
          {aboutPoints.map((p, i) => (
            <li
              key={i}
              className="text-xs leading-relaxed pl-5 relative"
              style={{
                color: p.italic ? "var(--text)" : "var(--text2)",
                fontStyle: p.italic ? "italic" : "normal",
              }}
            >
              <span
                className="absolute left-0 top-1"
                style={{ color: "var(--green)", fontSize: 8 }}
              >
                ▶
              </span>
              {p.text}
              {p.accent && (
                <span style={{ color: "var(--blue)" }}> {p.accent}</span>
              )}
              {p.end}
            </li>
          ))}
        </ul>

        {/* ASCII panel — hidden on mobile */}
        <div
          className="hidden md:flex flex-col items-center justify-center rounded-xl p-4"
          style={{
            background: "var(--bg3)",
            border: "1px solid var(--border)",
            minWidth: 160,
          }}
        >
          <pre
            className="mb-3"
            style={{ fontSize: 10, lineHeight: 1.5, color: "var(--green)", fontFamily: "JetBrains Mono, monospace" }}
          >{`  ╔══════════╗
  ║  <code/>  ║
  ║  think.  ║
  ║  build.  ║
  ║  repeat. ║
  ╚══════════╝`}</pre>
          <span
            className="text-xs px-2 py-1 rounded"
            style={{
              border: "1px dashed var(--border)",
              color: "var(--text3)",
              fontSize: 10,
            }}
          >
            phantom programmer
          </span>
        </div>
      </div>
    </SectionCard>
  );
}
