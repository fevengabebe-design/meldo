"use client";
import { useEffect, useRef } from "react";
import Nav from "@/components/Nav";
import WaitlistSection from "@/components/WaitlistSection";

export default function Home() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      if (cursorRef.current) {
        cursorRef.current.style.left = e.clientX + "px";
        cursorRef.current.style.top = e.clientY + "px";
      }
      if (ringRef.current) {
        setTimeout(() => {
          if (ringRef.current) {
            ringRef.current.style.left = e.clientX + "px";
            ringRef.current.style.top = e.clientY + "px";
          }
        }, 60);
      }
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <>
      <div ref={cursorRef} className="cursor" />
      <div ref={ringRef} className="cursor-ring" />
      <Nav />

      {/* ── HERO ── */}
      <section style={{ minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", padding: "140px 60px 80px", position: "relative", overflow: "hidden" }}>
        {/* Grid bg */}
        <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(0,229,160,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,229,160,0.04) 1px, transparent 1px)", backgroundSize: "60px 60px", maskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%)", WebkitMaskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%)" }} />
        {/* Orbs */}
        <div style={{ position: "absolute", width: 600, height: 600, background: "radial-gradient(circle, rgba(0,229,160,0.15) 0%, transparent 70%)", top: -100, right: -100, borderRadius: "50%", filter: "blur(100px)", animation: "drift 12s ease-in-out infinite", pointerEvents: "none" }} />
        <div style={{ position: "absolute", width: 400, height: 400, background: "radial-gradient(circle, rgba(255,61,87,0.1) 0%, transparent 70%)", bottom: 0, left: -100, borderRadius: "50%", filter: "blur(100px)", animation: "drift 16s ease-in-out infinite reverse", pointerEvents: "none" }} />

        {/* Label */}
        <div style={{ display: "inline-flex", alignItems: "center", gap: 10, marginBottom: 32, position: "relative", zIndex: 1 }}>
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#00E5A0", boxShadow: "0 0 12px #00E5A0", animation: "pulse-dot 2s infinite" }} />
          <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: 2, textTransform: "uppercase" as const, color: "#00E5A0" }}>Now accepting early access signups</span>
        </div>

        {/* H1 */}
        <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(56px, 8vw, 110px)", fontWeight: 800, lineHeight: 0.95, letterSpacing: "-3px", color: "#F5F2EC", marginBottom: 36, position: "relative", zIndex: 1 }}>
          Healthcare<br />
          staffing,{" "}
          <span style={{ WebkitTextStroke: "1.5px rgba(255,255,255,0.3)", color: "transparent" }}>finally</span>
          <br />
          <span style={{ color: "#00E5A0" }}>fixed.</span>
        </h1>

        <p style={{ fontSize: 18, lineHeight: 1.7, color: "#555", maxWidth: 520, marginBottom: 52, fontWeight: 400, position: "relative", zIndex: 1 }}>
          The platform where <strong style={{ color: "#CCC" }}>nurses find their best shifts</strong>, hospitals fill every position, and agencies grow their business — all in one place.
        </p>

        <div style={{ display: "flex", gap: 16, flexWrap: "wrap", position: "relative", zIndex: 1, marginBottom: 80 }}>
          <a href="#waitlist" style={{ background: "#00E5A0", color: "#0A0A0A", padding: "16px 36px", borderRadius: 8, fontSize: 14, fontWeight: 700, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 10, transition: "all 0.2s", boxShadow: "0 0 40px rgba(0,229,160,0.25)" }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = "translateY(-3px)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 0 60px rgba(0,229,160,0.4)"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 0 40px rgba(0,229,160,0.25)"; }}>
            Join the waitlist →
          </a>
          <a href="#for-you" style={{ background: "transparent", color: "#F5F2EC", padding: "16px 36px", borderRadius: 8, fontSize: 14, fontWeight: 600, textDecoration: "none", border: "1px solid rgba(255,255,255,0.07)", display: "inline-flex", alignItems: "center", gap: 10, transition: "all 0.2s" }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.3)"; (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.04)"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.07)"; (e.currentTarget as HTMLElement).style.background = "transparent"; }}>
            See how it works
          </a>
        </div>

        {/* Ticker */}
        <div style={{ position: "relative", zIndex: 1, overflow: "hidden", borderTop: "1px solid rgba(255,255,255,0.07)", borderBottom: "1px solid rgba(255,255,255,0.07)", padding: "14px 0" }}>
          <div style={{ display: "flex", gap: 0, animation: "ticker 25s linear infinite", whiteSpace: "nowrap", width: "max-content" }}>
            {[...Array(2)].map((_, i) => (
              <div key={i} style={{ display: "flex" }}>
                {["RN Marketplace", "ICU Specialists", "ER Nurses", "CNAs", "Home Caregivers", "Agency Tools", "Instant Matching", "Verified Credentials", "Same-Day Shifts", "AI Recommendations"].map(item => (
                  <div key={item} style={{ display: "flex", alignItems: "center", gap: 16, padding: "0 40px", fontSize: 12, fontWeight: 600, letterSpacing: "1.5px", textTransform: "uppercase" as const, color: "#555" }}>
                    <span style={{ color: "#00E5A0", fontSize: 16 }}>✦</span>
                    {item}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", borderTop: "1px solid rgba(255,255,255,0.07)", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
        {[
          { num: "20–30", sup: "%", label: "Less hospitals spend on staffing through Meldo vs. traditional agencies" },
          { num: "2.3", sup: "hr", label: "Average time to fill an urgent shift with Meldo's matching engine" },
          { num: "3", sup: "×", label: "Worker types on one platform — RNs, CNAs, and Caregivers" },
          { num: "0", sup: "$", label: "Platform fee for workers — Meldo is always free for nurses and caregivers" },
        ].map(({ num, sup, label }) => (
          <div key={label} style={{ padding: "48px 40px", borderRight: "1px solid rgba(255,255,255,0.07)", transition: "background 0.3s", cursor: "default" }}
            onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = "rgba(0,229,160,0.06)"}
            onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = "transparent"}>
            <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 52, fontWeight: 800, color: "#F5F2EC", lineHeight: 1, letterSpacing: "-2px", marginBottom: 8 }}>
              {num}<sup style={{ fontSize: 28, color: "#00E5A0", verticalAlign: "super" }}>{sup}</sup>
            </div>
            <div style={{ fontSize: 13, color: "#555", lineHeight: 1.5 }}>{label}</div>
          </div>
        ))}
      </div>

      {/* ── WHO IT'S FOR ── */}
      <section id="for-you" style={{ padding: "120px 60px" }}>
        <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: 3, textTransform: "uppercase" as const, color: "#00E5A0", display: "block", marginBottom: 20 }}>Built for everyone in healthcare staffing</span>
        <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(36px, 5vw, 60px)", fontWeight: 800, lineHeight: 1, color: "#F5F2EC", letterSpacing: "-1.5px", marginBottom: 16 }}>
          One platform.<br /><span style={{ color: "#555" }}>Three ways to win.</span>
        </h2>
        <p style={{ fontSize: 16, color: "#555", lineHeight: 1.8, maxWidth: 500, marginBottom: 64 }}>
          Whether you&apos;re a nurse looking for your next shift, a hospital filling ICU positions, or an agency scaling your roster — Meldo was built for you.
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 2, background: "rgba(255,255,255,0.07)" }}>
          {[
            { num: "01", icon: "🩺", title: "Nurses, CNAs & Caregivers", desc: "Browse hundreds of verified shifts from top hospitals and agencies. No exclusivity agreements. No hidden fees. Just the best opportunities, matched to your skills and schedule.", features: ["Browse & apply to shifts in real time", "Verified credentials stored in one place", "Transparent pay rates — no surprises", "Rate employers and build your reputation", "Get matched by AI — never search blind again"] },
            { num: "02", icon: "🏥", title: "Hospitals & Health Facilities", desc: "Post urgent shifts and fill them in hours, not days. Browse verified workers across agencies and direct hires, all on one platform. Cut staffing costs by 20–30%.", features: ["Post jobs and get matched workers instantly", "Browse talent from multiple agencies side by side", "Digital contracts and compliance documents", "Real-time workforce management dashboard", "Reduce dependence on expensive last-minute fills"] },
            { num: "03", icon: "🏢", title: "Staffing Agencies", desc: "List your entire roster on the Meldo marketplace and start receiving inbound requests from hospitals. Manage placements, billing, and scheduling all in one place.", features: ["Marketplace listing for your full roster", "Inbound job requests from verified hospitals", "Manage placements and contracts digitally", "Credentialing tools that keep your workers compliant", "Analytics to grow your placements month over month"] },
            { num: "04", icon: "🏠", title: "Families & Care Recipients", desc: "Book trusted, vetted caregivers for home health care directly through Meldo. Transparent pricing, verified backgrounds, and real-time caregiver profiles.", features: ["Browse and book caregivers for home care", "View caregiver backgrounds and reviews", "Manage schedules and recurring bookings", "Direct billing — no agency markups", "Meldo-employed care team, not random contractors"] },
          ].map(({ num, icon, title, desc, features }) => (
            <div key={title} style={{ background: "#0A0A0A", padding: 48, position: "relative", overflow: "hidden", transition: "background 0.3s", cursor: "default" }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.background = "#111";
                const bar = (e.currentTarget as HTMLElement).querySelector(".role-bar") as HTMLElement;
                if (bar) bar.style.transform = "scaleX(1)";
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.background = "#0A0A0A";
                const bar = (e.currentTarget as HTMLElement).querySelector(".role-bar") as HTMLElement;
                if (bar) bar.style.transform = "scaleX(0)";
              }}>
              <div className="role-bar" style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 2, background: "#00E5A0", transform: "scaleX(0)", transformOrigin: "left", transition: "transform 0.4s ease" }} />
              <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 72, fontWeight: 800, color: "rgba(255,255,255,0.04)", position: "absolute", top: 20, right: 30, lineHeight: 1, pointerEvents: "none" }}>{num}</div>
              <div style={{ width: 48, height: 48, borderRadius: 12, background: "rgba(0,229,160,0.12)", border: "1px solid rgba(0,229,160,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, marginBottom: 24 }}>{icon}</div>
              <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: 22, fontWeight: 700, color: "#F5F2EC", marginBottom: 12, letterSpacing: "-0.3px" }}>{title}</h3>
              <p style={{ fontSize: 14, color: "#555", lineHeight: 1.7, marginBottom: 24 }}>{desc}</p>
              <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: 8 }}>
                {features.map(f => (
                  <li key={f} style={{ fontSize: 13, color: "#666", display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{ width: 4, height: 4, background: "#00E5A0", borderRadius: "50%", flexShrink: 0, display: "inline-block" }} />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id="how" style={{ padding: "120px 60px", background: "#111111", borderTop: "1px solid rgba(255,255,255,0.07)", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
        <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: 3, textTransform: "uppercase" as const, color: "#00E5A0", display: "block", marginBottom: 20 }}>Simple by design</span>
        <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(36px, 5vw, 60px)", fontWeight: 800, lineHeight: 1, color: "#F5F2EC", letterSpacing: "-1.5px", marginBottom: 60 }}>
          From signup to<br /><span style={{ color: "#555" }}>first shift in minutes.</span>
        </h2>

        <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
          {[
            { n: "01", title: "Create your profile in minutes", desc: "Sign up, upload your credentials once, and you're verified. Nurses get a portable, shareable profile. Hospitals and agencies get a dashboard ready to post and browse from day one." },
            { n: "02", title: "Post or browse — it's instant", desc: "Hospitals post a shift and matched workers are notified instantly. Workers browse real-time openings filtered by specialty, location, shift type, and pay rate. No waiting rooms. No phone calls." },
            { n: "03", title: "Match, book, and confirm digitally", desc: "Meldo's matching engine surfaces the best fit for every position. Workers apply with one tap. Employers review and confirm. Digital contracts are signed in the platform — no fax machines." },
            { n: "04", title: "Show up. Get paid.", desc: "After each shift, both sides rate the experience. Payments are processed automatically. Workers track every dollar earned. Hospitals manage spend in one dashboard. Agencies handle billing without spreadsheets." },
          ].map(({ n, title, desc }) => (
            <div key={n} style={{ display: "grid", gridTemplateColumns: "80px 1fr", gap: 40, alignItems: "start", padding: "40px 0", borderBottom: "1px solid rgba(255,255,255,0.07)", transition: "all 0.3s", cursor: "default" }}
              onMouseEnter={e => { const num = (e.currentTarget as HTMLElement).querySelector(".step-num") as HTMLElement; if (num) num.style.color = "#00E5A0"; }}
              onMouseLeave={e => { const num = (e.currentTarget as HTMLElement).querySelector(".step-num") as HTMLElement; if (num) num.style.color = "rgba(255,255,255,0.08)"; }}>
              <div className="step-num" style={{ fontFamily: "'Syne', sans-serif", fontSize: 56, fontWeight: 800, color: "rgba(255,255,255,0.08)", lineHeight: 1, transition: "color 0.3s", paddingTop: 4 }}>{n}</div>
              <div>
                <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: 24, fontWeight: 700, color: "#F5F2EC", marginBottom: 10, letterSpacing: "-0.3px" }}>{title}</h3>
                <p style={{ fontSize: 15, color: "#555", lineHeight: 1.7, maxWidth: 600 }}>{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── DUAL MODEL ── */}
      <section style={{ padding: "120px 60px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
          {/* Diagram */}
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ background: "#00E5A0", borderRadius: 12, padding: "24px 28px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 20, fontWeight: 800, color: "#0A0A0A", letterSpacing: "-0.3px" }}>Meldo Platform</div>
                <div style={{ fontSize: 12, color: "rgba(0,0,0,0.6)", marginTop: 2 }}>The operating system for healthcare workforce</div>
              </div>
              <span style={{ background: "rgba(0,0,0,0.15)", color: "#0A0A0A", padding: "4px 10px", borderRadius: 20, fontSize: 10, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase" as const }}>Core</span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              {[
                { title: "Marketplace", sub: "Agencies + direct workers", highlight: false },
                { title: "Meldo Direct", sub: "Meldo's own agency arm", highlight: true },
                { title: "Hospitals & Facilities", sub: "Employer side", highlight: false },
                { title: "Home Care Portal", sub: "Consumer bookings", highlight: true },
              ].map(({ title, sub, highlight }) => (
                <div key={title} style={{ background: highlight ? "rgba(0,229,160,0.08)" : "#111", border: `1px solid ${highlight ? "rgba(0,229,160,0.25)" : "rgba(255,255,255,0.07)"}`, borderRadius: 10, padding: "16px 18px", transition: "border-color 0.2s" }}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.borderColor = "rgba(0,229,160,0.3)"}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.borderColor = highlight ? "rgba(0,229,160,0.25)" : "rgba(255,255,255,0.07)"}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: highlight ? "#00E5A0" : "#F5F2EC", marginBottom: 2 }}>{title}</div>
                  <div style={{ fontSize: 11, color: "#555" }}>{sub}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Content */}
          <div>
            <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: 3, textTransform: "uppercase" as const, color: "#00E5A0", display: "block", marginBottom: 20 }}>The Meldo Advantage</span>
            <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(32px, 4vw, 48px)", fontWeight: 800, lineHeight: 1, color: "#F5F2EC", letterSpacing: "-1.5px", marginBottom: 20 }}>
              Marketplace and agency. <span style={{ color: "#555" }}>At once.</span>
            </h2>
            <p style={{ fontSize: 15, color: "#555", lineHeight: 1.7, marginBottom: 36 }}>
              Most platforms choose one path. Meldo runs both simultaneously — creating a compounding advantage that pure marketplaces and pure agencies can&apos;t match.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {[
                { icon: "⚡", title: "Revenue from day one", desc: "Meldo's own agency generates direct operating revenue before the marketplace reaches scale." },
                { icon: "🔗", title: "Network effects that compound", desc: "More hospitals attract more agencies, which deepens the talent pool, which makes every match better." },
                { icon: "🛡️", title: "Credibility that's built in", desc: "Meldo's own agency builds trust with hospitals — making third-party agencies more attractive too." },
              ].map(({ icon, title, desc }) => (
                <div key={title} style={{ display: "flex", gap: 16, alignItems: "flex-start", padding: 20, borderRadius: 10, border: "1px solid rgba(255,255,255,0.07)", transition: "all 0.2s", cursor: "default" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(0,229,160,0.2)"; (e.currentTarget as HTMLElement).style.background = "rgba(0,229,160,0.04)"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.07)"; (e.currentTarget as HTMLElement).style.background = "transparent"; }}>
                  <div style={{ width: 40, height: 40, borderRadius: 10, background: "rgba(0,229,160,0.12)", border: "1px solid rgba(0,229,160,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>{icon}</div>
                  <div>
                    <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 16, fontWeight: 700, color: "#F5F2EC", marginBottom: 4 }}>{title}</div>
                    <div style={{ fontSize: 13, color: "#555", lineHeight: 1.6 }}>{desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── WAITLIST ── */}
      <WaitlistSection />

      {/* ── FOOTER ── */}
      <footer style={{ padding: "48px 60px", borderTop: "1px solid rgba(255,255,255,0.07)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 20, fontWeight: 800, color: "#F5F2EC", letterSpacing: "-0.5px" }}>
          mel<span style={{ color: "#00E5A0" }}>do</span>
        </div>
        <div style={{ fontSize: 13, color: "#333" }}>© 2026 Meldo. All rights reserved.</div>
        <div style={{ display: "flex", gap: 24 }}>
          {["Privacy", "Terms", "Contact"].map(l => (
            <a key={l} href="#" style={{ fontSize: 13, color: "#444", textDecoration: "none", transition: "color 0.2s" }}
              onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = "#CCC"}
              onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = "#444"}>{l}</a>
          ))}
        </div>
      </footer>
    </>
  );
}
