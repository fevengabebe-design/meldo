"use client";
import { useState } from "react";

type Role = "worker" | "hospital" | "agency";

const roles: { id: Role; label: string; emoji: string; fields: { id: string; label: string; placeholder: string; type?: string }[] }[] = [
  {
    id: "worker",
    label: "I'm a Nurse / CNA / Caregiver",
    emoji: "🩺",
    fields: [
      { id: "name", label: "Full Name", placeholder: "Sarah Chen" },
      { id: "email", label: "Work / Personal Email", placeholder: "sarah@email.com", type: "email" },
      { id: "role_type", label: "I am a...", placeholder: "RN / CNA / Caregiver" },
      { id: "specialty", label: "Specialty / Unit", placeholder: "e.g. ICU, ER, Med-Surg, Home Care" },
      { id: "location", label: "City, State", placeholder: "Seattle, WA" },
    ],
  },
  {
    id: "hospital",
    label: "I'm a Hospital / Facility",
    emoji: "🏥",
    fields: [
      { id: "name", label: "Your Name", placeholder: "Jane Smith" },
      { id: "email", label: "Work Email", placeholder: "jane@seattlegeneral.org", type: "email" },
      { id: "facility", label: "Facility Name", placeholder: "Seattle General Hospital" },
      { id: "role_type", label: "Your Role", placeholder: "HR Director / Staffing Manager / CNO" },
      { id: "location", label: "City, State", placeholder: "Seattle, WA" },
    ],
  },
  {
    id: "agency",
    label: "I'm a Staffing Agency",
    emoji: "🏢",
    fields: [
      { id: "name", label: "Your Name", placeholder: "Marcus Johnson" },
      { id: "email", label: "Work Email", placeholder: "marcus@agencyname.com", type: "email" },
      { id: "facility", label: "Agency Name", placeholder: "Pacific NW Nursing Agency" },
      { id: "role_type", label: "Your Role", placeholder: "Owner / Operations / Recruiter" },
      { id: "location", label: "City, State", placeholder: "Seattle, WA" },
    ],
  },
];

export default function WaitlistSection() {
  const [activeRole, setActiveRole] = useState<Role>("worker");
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const currentRole = roles.find(r => r.id === activeRole)!;

  const handleInput = (id: string, value: string) => {
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, role: activeRole }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Something went wrong");
      }

      setStatus("success");
      setFormData({});
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  };

  return (
    <section id="waitlist" style={{ padding: "120px 60px", background: "#111111", borderTop: "1px solid rgba(255,255,255,0.07)" }}>
      <div style={{ maxWidth: 760, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: 3, textTransform: "uppercase", color: "#00E5A0", display: "block", marginBottom: 16 }}>
            Early Access
          </span>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(36px, 5vw, 56px)", fontWeight: 800, color: "#F5F2EC", letterSpacing: "-1.5px", lineHeight: 1, marginBottom: 16 }}>
            Be the first on<br />
            <span style={{ color: "#00E5A0" }}>Meldo</span>
          </h2>
          <p style={{ fontSize: 16, color: "#555", lineHeight: 1.7, maxWidth: 440, margin: "0 auto" }}>
            We&apos;re launching soon in Seattle. Join the waitlist and get priority access, early pricing, and a say in what we build.
          </p>
        </div>

        {/* Counter */}
        <div style={{ display: "flex", justifyContent: "center", gap: 40, marginBottom: 48 }}>
          {[["247+", "Nurses signed up"], ["18", "Hospitals interested"], ["12", "Agencies onboarding"]].map(([num, label]) => (
            <div key={label} style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 28, fontWeight: 800, color: "#00E5A0" }}>{num}</div>
              <div style={{ fontSize: 12, color: "#555", marginTop: 2 }}>{label}</div>
            </div>
          ))}
        </div>

        {status === "success" ? (
          <div style={{ textAlign: "center", padding: "60px 40px", background: "rgba(0,229,160,0.06)", border: "1px solid rgba(0,229,160,0.2)", borderRadius: 16 }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>🎉</div>
            <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: 24, fontWeight: 700, color: "#F5F2EC", marginBottom: 10 }}>
              You&apos;re on the list!
            </h3>
            <p style={{ color: "#555", lineHeight: 1.6, maxWidth: 380, margin: "0 auto 24px" }}>
              We&apos;ll reach out with your early access invite as soon as we launch in your area. Stay close.
            </p>
            <button
              onClick={() => setStatus("idle")}
              style={{ background: "transparent", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 8, padding: "10px 24px", color: "#F5F2EC", fontSize: 13, cursor: "pointer", fontFamily: "'Instrument Sans', sans-serif" }}
            >
              Submit another →
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 16, padding: "36px 40px" }}>
            {/* Role selector */}
            <div style={{ marginBottom: 28 }}>
              <p style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.5px", color: "#555", textTransform: "uppercase", marginBottom: 10 }}>I am a...</p>
              <div style={{ display: "flex" }}>
                {roles.map(r => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => { setActiveRole(r.id); setFormData({}); }}
                    className={`role-tab${activeRole === r.id ? " active" : ""}`}
                  >
                    {r.emoji} {r.label.split(" I'm a ")[1] ?? r.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Dynamic fields */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
              {currentRole.fields.map((field, i) => (
                <div key={field.id} style={{ gridColumn: i === 0 || field.id === "specialty" || field.id === "facility" ? "1 / -1" : undefined }}>
                  <label style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.5px", color: "#555", textTransform: "uppercase", display: "block", marginBottom: 6 }}>
                    {field.label}
                  </label>
                  <input
                    type={field.type ?? "text"}
                    placeholder={field.placeholder}
                    value={formData[field.id] ?? ""}
                    onChange={e => handleInput(field.id, e.target.value)}
                    className="meldo-input"
                    required={field.id === "name" || field.id === "email"}
                  />
                </div>
              ))}
            </div>

            {/* Error */}
            {status === "error" && (
              <p style={{ fontSize: 13, color: "#FF3D57", marginBottom: 14 }}>{errorMsg}</p>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={status === "loading"}
              style={{
                width: "100%", padding: "16px", borderRadius: 8, border: "none",
                background: status === "loading" ? "rgba(0,229,160,0.5)" : "#00E5A0",
                color: "#0A0A0A", fontFamily: "'Instrument Sans', sans-serif",
                fontSize: 14, fontWeight: 700, cursor: status === "loading" ? "not-allowed" : "pointer",
                transition: "all 0.2s", boxShadow: "0 0 40px rgba(0,229,160,0.2)",
              }}
              onMouseEnter={e => { if (status !== "loading") (e.currentTarget as HTMLElement).style.boxShadow = "0 0 60px rgba(0,229,160,0.4)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.boxShadow = "0 0 40px rgba(0,229,160,0.2)"; }}
            >
              {status === "loading" ? "Joining waitlist..." : "→ Join the Waitlist"}
            </button>

            <p style={{ fontSize: 12, color: "#444", textAlign: "center", marginTop: 12 }}>
              No spam. No credit card. Just early access.
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
