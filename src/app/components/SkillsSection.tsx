"use client";
import { useEffect, useRef, useState } from "react";

const skillGroups = [
  {
    cat: "Google Workspace",
    color: "#0ea5e9",
    icon: "📊",
    skills: [
      { name: "Google Sheets", level: 95 },
      { name: "Google Apps Script", level: 90 },
      { name: "Google Sites", level: 85 },
      { name: "Google Forms", level: 88 },
      { name: "Google Workspace", level: 92 },
    ],
  },
  {
    cat: "Systems & Automation",
    color: "#0369a1",
    icon: "⚙️",
    skills: [
      { name: "Workflow Automation", level: 92 },
      { name: "FMS / IMS / TMS", level: 90 },
      { name: "MIS Systems", level: 90 },
      { name: "Intranet Systems", level: 82 },
    ],
  },
  {
    cat: "Data Management",
    color: "#0284c7",
    icon: "🗂️",
    skills: [
      { name: "Data Analysis", level: 88 },
      { name: "Pivot Tables", level: 90 },
      { name: "Advanced Excel", level: 88 },
      { name: "QUERY() / ARRAYFORMULA", level: 87 },
      { name: "Reporting Dashboards", level: 90 },
    ],
  },
  {
    cat: "Business & Process",
    color: "#0ea5e9",
    icon: "📈",
    skills: [
      { name: "MIS Reporting", level: 90 },
      { name: "Process Optimization", level: 88 },
      { name: "Productivity Systems", level: 87 },
      { name: "Decision Support", level: 85 },
    ],
  },
];

const allChips = [
  "Google Sheets", "Google Apps Script", "Google Sites", "Google Forms", "Google Workspace",
  "FMS", "MIS", "IMS", "TMS", "Intranet Systems", "Workflow Automation",
  "Data Analysis", "Pivot Tables", "Data Cleaning", "Advanced Excel", "Reporting Dashboards",
  "QUERY()", "ARRAYFORMULA", "MIS Reporting", "Process Optimization",
  "Productivity Systems", "Decision Support", "Record Standardization", "Stakeholder Reporting",
];

export default function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [filled, setFilled] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setFilled(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="skills" ref={sectionRef} className="section" style={{ background: "rgba(255,255,255,0.95)" }}>
      <div style={{ maxWidth: 920 }}>
        <div className="section-badge">05 / Skills</div>
        <h2 className="section-title">
          Technical <span className="highlight">Arsenal</span>
        </h2>
        <p className="section-subtitle">
          From structured data to deployed automations — my toolkit across the full Google Workspace &amp; systems stack.
        </p>

        {/* Progress bars grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(360px, 1fr))", gap: "1.5rem", marginBottom: "2.5rem" }}>
          {skillGroups.map((grp) => (
            <div key={grp.cat} className="card">
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.5rem" }}>
                <span
                  style={{
                    width: 36, height: 36, borderRadius: 9,
                    background: `${grp.color}12`, border: `1px solid ${grp.color}25`,
                    display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1rem",
                  }}
                >
                  {grp.icon}
                </span>
                <span style={{ fontWeight: 700, color: "#0c1a2e", fontSize: "0.9rem" }}>{grp.cat}</span>
              </div>
              {grp.skills.map((sk) => (
                <div key={sk.name} className="skill-row">
                  <div className="skill-label">
                    <span>{sk.name}</span>
                    <span style={{ color: grp.color }}>{sk.level}%</span>
                  </div>
                  <div className="skill-bar-bg">
                    <div
                      className="skill-bar-fill"
                      style={{
                        width: filled ? `${sk.level}%` : "0%",
                        background: `linear-gradient(90deg, ${grp.color}, ${grp.color}88)`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* All chips */}
        <div>
          <h3 style={{ fontFamily: "'Fira Code', monospace", fontSize: "0.7rem", fontWeight: 600, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: "1rem" }}>
            All Skills & Tools
          </h3>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem" }}>
            {allChips.map((chip) => (
              <span key={chip} className="skill-chip">{chip}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
