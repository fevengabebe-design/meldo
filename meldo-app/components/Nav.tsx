"use client";
import { useState, useEffect } from "react";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 500,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "20px 60px",
        borderBottom: `1px solid ${scrolled ? "rgba(255,255,255,0.07)" : "transparent"}`,
        background: scrolled ? "rgba(10,10,10,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        transition: "all 0.3s ease",
      }}
    >
      <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 22, fontWeight: 800, color: "#F5F2EC", letterSpacing: "-0.5px" }}>
        mel<span style={{ color: "#00E5A0" }}>do</span>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 40 }}>
        <a href="#for-you" style={{ fontSize: 13, fontWeight: 500, color: "#555", textDecoration: "none", transition: "color 0.2s", letterSpacing: "0.3px" }}
          onMouseEnter={e => (e.currentTarget.style.color = "#F5F2EC")}
          onMouseLeave={e => (e.currentTarget.style.color = "#555")}>Who it&apos;s for</a>
        <a href="#how" style={{ fontSize: 13, fontWeight: 500, color: "#555", textDecoration: "none", transition: "color 0.2s", letterSpacing: "0.3px" }}
          onMouseEnter={e => (e.currentTarget.style.color = "#F5F2EC")}
          onMouseLeave={e => (e.currentTarget.style.color = "#555")}>How it works</a>
        <a href="#waitlist"
          style={{
            background: "#00E5A0", color: "#0A0A0A",
            padding: "10px 22px", borderRadius: 6,
            fontSize: 13, fontWeight: 700, textDecoration: "none",
            transition: "all 0.2s",
          }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "#fff"; (e.currentTarget as HTMLElement).style.transform = "translateY(-1px)"; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "#00E5A0"; (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; }}
        >
          Join Waitlist
        </a>
      </div>
    </nav>
  );
}
