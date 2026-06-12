"use client";

const experiences = [
  {
    role: "MIS Executive",
    company: "Indian Art Villa",
    period: "Apr 2023 – Present",
    type: "Full-time",
    color: "#0ea5e9",
    icon: "🏢",
    points: [
      "Designed tailored Google Sheets automation solutions to enhance team productivity",
      "Built and maintained MIS dashboards for real-time reporting and decision-making",
      "Engineered system-driven workflows with Google Apps Script (auto-numbering, validations, PDF generation)",
      "Developed internal FMS, IMS & TMS tools on Google Workspace, eliminating manual data entry",
    ],
  },
  {
    role: "Data Management Executive",
    company: "Bardiya Minerals",
    period: "Aug 2019 – Apr 2023 · 3.9 yrs",
    type: "On-site",
    color: "#0284c7",
    icon: "📊",
    points: [
      "Managed and organized operational data with structured Google Sheets & Pivot Tables",
      "Created reporting workbooks and Google Sites intranet pages for the team",
      "Improved data accuracy and standardized record-keeping across departments",
      "Automated repetitive data tasks to reduce manual effort and turnaround time",
    ],
  },
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="section" style={{ background: "rgba(240,249,255,0.95)" }}>
      <div style={{ maxWidth: 860 }}>
        <div className="section-badge">02 / Experience</div>
        <h2 className="section-title">
          Work <span className="highlight">Experience</span>
        </h2>
        <p className="section-subtitle">
          Real-world experience in data management, workflow automation & MIS systems.
        </p>

        <div className="timeline">
          {experiences.map((exp, idx) => (
            <div key={idx} className="timeline-item">
              <div className="timeline-dot" style={{ borderColor: exp.color, boxShadow: `0 0 0 4px ${exp.color}18` }} />
              <div className="card">
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-start", gap: "0.75rem", marginBottom: "1.25rem" }}>
                  <div style={{ display: "flex", gap: "0.875rem", alignItems: "flex-start" }}>
                    <span style={{
                      width: 44, height: 44, borderRadius: 12, flexShrink: 0,
                      background: `${exp.color}12`, border: `1px solid ${exp.color}25`,
                      display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.2rem",
                    }}>
                      {exp.icon}
                    </span>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: "1rem", color: "#0c1a2e", marginBottom: "0.2rem" }}>{exp.role}</div>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexWrap: "wrap" }}>
                        <span style={{ fontWeight: 600, color: exp.color, fontSize: "0.875rem" }}>{exp.company}</span>
                        <span style={{
                          padding: "0.15rem 0.6rem", borderRadius: 999,
                          background: `${exp.color}10`, border: `1px solid ${exp.color}25`,
                          color: exp.color, fontSize: "0.7rem", fontWeight: 500,
                        }}>
                          {exp.type}
                        </span>
                      </div>
                    </div>
                  </div>
                  <span style={{
                    fontFamily: "'Fira Code', monospace",
                    fontSize: "0.72rem", color: "#64748b",
                    background: "#f0f9ff", border: "1px solid #e0f2fe",
                    padding: "0.3rem 0.75rem", borderRadius: 999,
                  }}>
                    {exp.period}
                  </span>
                </div>

                <ul style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                  {exp.points.map((pt, i) => (
                    <li key={i} style={{ display: "flex", gap: "0.75rem", fontSize: "0.875rem", color: "#475569", lineHeight: 1.65 }}>
                      <span style={{ width: 6, height: 6, borderRadius: "50%", background: exp.color, flexShrink: 0, marginTop: "0.55rem" }} />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
