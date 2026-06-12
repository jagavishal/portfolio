"use client";

const certs = [
  { title: "Google Apps Script", org: "Workflow Automation", year: "Systems", icon: "⚙️", color: "#0ea5e9", desc: "System-driven workflows & scripted automation — auto-numbering, validations, PDF generation." },
  { title: "Google Sheets & Workspace", org: "Data Management", year: "Core", icon: "📊", color: "#0369a1", desc: "Dashboards, Pivot Tables & QUERY pipelines for structured, accurate data management." },
  { title: "MIS & Reporting Systems", org: "FMS · MIS · IMS · TMS", year: "Workspace", icon: "📈", color: "#0284c7", desc: "Internal systems on Google Workspace for real-time reporting and decision-making." },
  { title: "Master's — Business Economics", org: "University of Kota", year: "2022–24", icon: "🎓", color: "#0ea5e9", desc: "Post-graduate study in business & managerial economics with a focus on data-driven decisions." },
  { title: "B.Com — Accounting", org: "University of Kota", year: "2019–22", icon: "📚", color: "#0369a1", desc: "Commerce foundation in accounting, finance & business fundamentals." },
];

export default function CertificationsSection() {
  return (
    <section id="certifications" className="section" style={{ background: "rgba(240,249,255,0.97)" }}>
      <div style={{ maxWidth: 920 }}>
        <div className="section-badge">06 / Core Expertise</div>
        <h2 className="section-title">
          Skills & <span className="highlight">Credentials</span>
        </h2>
        <p className="section-subtitle">
          Core expertise and academic credentials validating my work across data &amp; automation.
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "1.25rem" }}>
          {certs.map((c) => (
            <div key={c.title} className="card">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1rem" }}>
                <span
                  style={{
                    width: 44, height: 44, borderRadius: 12, flexShrink: 0,
                    background: `${c.color}12`, border: `1px solid ${c.color}25`,
                    display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.2rem",
                  }}
                >
                  {c.icon}
                </span>
                <span
                  style={{
                    fontFamily: "'Fira Code', monospace",
                    fontSize: "0.68rem", color: c.color,
                    background: `${c.color}10`, border: `1px solid ${c.color}20`,
                    padding: "0.2rem 0.6rem", borderRadius: 999,
                  }}
                >
                  {c.year}
                </span>
              </div>
              <h3 style={{ fontWeight: 700, fontSize: "0.9rem", color: "#0c1a2e", marginBottom: "0.3rem", lineHeight: 1.4 }}>
                {c.title}
              </h3>
              <p style={{ fontSize: "0.8rem", fontWeight: 600, color: c.color, marginBottom: "0.5rem" }}>
                {c.org}
              </p>
              <p style={{ fontSize: "0.78rem", color: "#64748b", lineHeight: 1.6 }}>{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
