"use client";

export default function AboutSection() {
  return (
    <section id="about" className="section" style={{ background: "rgba(255,255,255,0.92)" }}>
      <div style={{ maxWidth: 860 }}>
        <div className="section-badge">01 / About Me</div>
        <h2 className="section-title">
          Turning Data Into <span className="highlight">Decisions</span>
        </h2>
        <p className="section-subtitle">
          Passionate about streamlining processes — and building system-driven workflows that boost productivity.
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem", alignItems: "start" }}>
          {/* Left - Bio */}
          <div>
            <div className="card" style={{ marginBottom: "1.25rem" }}>
              <p style={{ color: "#475569", lineHeight: 1.9, fontSize: "0.95rem" }}>
                Hey! I&apos;m <strong style={{ color: "#0c1a2e" }}>Vishal Jaga</strong>, a Data Management and Workflow Automation specialist based in{" "}
                <strong style={{ color: "#0ea5e9" }}>Jaipur, Rajasthan</strong>. I streamline processes, improve data accuracy and build system-driven workflows that eliminate manual work.
              </p>
            </div>
            <div className="card" style={{ marginBottom: "1.25rem" }}>
              <p style={{ color: "#475569", lineHeight: 1.9, fontSize: "0.95rem" }}>
                Currently <strong style={{ color: "#0369a1" }}>MIS Executive at Indian Art Villa</strong> — designing FMS, IMS &amp; TMS tools and MIS dashboards on Google Workspace with Google Apps Script. Previously <strong style={{ color: "#0369a1" }}>Data Management Executive at Bardiya Minerals</strong>.
              </p>
            </div>
            <div className="card">
              <p style={{ color: "#475569", lineHeight: 1.9, fontSize: "0.95rem" }}>
                Completed <strong style={{ color: "#0c1a2e" }}>Master&apos;s in Business/Managerial Economics</strong> and <strong style={{ color: "#0c1a2e" }}>B.Com in Accounting</strong> from <strong style={{ color: "#0369a1" }}>University of Kota</strong>, building a strong foundation in data analysis and structured decision-making.
              </p>
            </div>
          </div>

          {/* Right - What I do */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {[
              { e: "📊", t: "Data Management", d: "Structured Google Sheets, Pivot Tables, data cleaning & standardized record-keeping for accuracy.", c: "#0ea5e9" },
              { e: "🤖", t: "Workflow Automation", d: "System-driven workflows — auto-numbering, validations, PDF generation that eliminate manual data entry.", c: "#0369a1" },
              { e: "⚙️", t: "Google Apps Script Systems", d: "Scripted automation building FMS, IMS & TMS tools on Google Workspace.", c: "#0284c7" },
              { e: "📈", t: "MIS & Reporting", d: "MIS dashboards & reporting workbooks for real-time reporting and better decision-making.", c: "#0ea5e9" },
            ].map((item) => (
              <div
                key={item.t}
                className="card"
                style={{ display: "flex", gap: "1rem", alignItems: "flex-start", padding: "1.25rem" }}
              >
                <span
                  style={{
                    width: 40, height: 40, borderRadius: 10, flexShrink: 0,
                    background: `${item.c}15`, border: `1px solid ${item.c}30`,
                    display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.1rem",
                  }}
                >
                  {item.e}
                </span>
                <div>
                  <div style={{ fontWeight: 700, fontSize: "0.9rem", color: "#0c1a2e", marginBottom: "0.2rem" }}>{item.t}</div>
                  <div style={{ fontSize: "0.8rem", color: "#64748b", lineHeight: 1.6 }}>{item.d}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
