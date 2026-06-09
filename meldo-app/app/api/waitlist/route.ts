import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

const NOTIFY_EMAIL = process.env.NOTIFY_EMAIL ?? "fev20@icloud.com";
const FROM_EMAIL = process.env.FROM_EMAIL ?? "onboarding@resend.dev";

const roleLabels: Record<string, string> = {
  worker: "Nurse / CNA / Caregiver",
  hospital: "Hospital / Facility",
  agency: "Staffing Agency",
};

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, role, role_type, specialty, facility, location } = body;

    if (!name || !email || !role) {
      return NextResponse.json({ error: "Name, email, and role are required." }, { status: 400 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }

    const roleLabel = roleLabels[role] ?? role;
    const detailLines = [
      role_type && `<b>Role/Type:</b> ${role_type}`,
      specialty && `<b>Specialty:</b> ${specialty}`,
      facility && `<b>Facility/Agency:</b> ${facility}`,
      location && `<b>Location:</b> ${location}`,
    ].filter(Boolean).join("<br/>");

    // 1. Notify you of every signup
    await resend.emails.send({
      from: FROM_EMAIL,
      to: NOTIFY_EMAIL,
      subject: `🩺 New Meldo Waitlist Signup — ${roleLabel}`,
      html: `
        <div style="font-family:sans-serif;max-width:520px;margin:0 auto;padding:32px;background:#0A0A0A;color:#CCC;border-radius:12px;">
          <div style="font-family:sans-serif;font-size:22px;font-weight:800;color:#00E5A0;margin-bottom:20px;">meldo</div>
          <h2 style="color:#F5F2EC;font-size:18px;margin-bottom:16px;">New waitlist signup ✨</h2>
          <table style="width:100%;border-collapse:collapse;">
            <tr><td style="padding:8px 0;color:#555;font-size:13px;width:100px;">Name</td><td style="padding:8px 0;color:#F5F2EC;font-size:13px;font-weight:600;">${name}</td></tr>
            <tr><td style="padding:8px 0;color:#555;font-size:13px;">Email</td><td style="padding:8px 0;color:#00E5A0;font-size:13px;">${email}</td></tr>
            <tr><td style="padding:8px 0;color:#555;font-size:13px;">Type</td><td style="padding:8px 0;color:#F5F2EC;font-size:13px;">${roleLabel}</td></tr>
          </table>
          ${detailLines ? `<div style="margin-top:16px;padding:16px;background:#111;border-radius:8px;font-size:13px;line-height:1.8;">${detailLines}</div>` : ""}
          <p style="margin-top:20px;font-size:12px;color:#444;">Submitted via meldo.net waitlist</p>
        </div>
      `,
    });

    // 2. Send confirmation to the person who signed up
    await resend.emails.send({
      from: FROM_EMAIL,
      to: email,
      subject: `You're on the Meldo waitlist 🎉`,
      html: `
        <div style="font-family:sans-serif;max-width:520px;margin:0 auto;padding:32px;background:#0A0A0A;color:#CCC;border-radius:12px;">
          <div style="font-family:sans-serif;font-size:24px;font-weight:800;color:#F5F2EC;margin-bottom:4px;">mel<span style="color:#00E5A0;">do</span></div>
          <p style="font-size:12px;color:#555;margin-bottom:32px;">Healthcare Staffing, Reimagined</p>
          
          <h2 style="color:#F5F2EC;font-size:22px;font-weight:700;margin-bottom:12px;">You're in, ${name.split(" ")[0]} 🎉</h2>
          <p style="font-size:15px;color:#888;line-height:1.7;margin-bottom:24px;">
            Thanks for joining the Meldo waitlist as a <strong style="color:#F5F2EC;">${roleLabel}</strong>. 
            We're building something that's going to change how healthcare staffing works — and we want you there from day one.
          </p>
          
          <div style="background:#111;border:1px solid rgba(255,255,255,0.07);border-radius:12px;padding:24px;margin-bottom:24px;">
            <p style="font-size:13px;font-weight:600;color:#00E5A0;margin-bottom:12px;">What happens next:</p>
            <ul style="list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:10px;">
              <li style="font-size:13px;color:#888;display:flex;gap:10px;"><span style="color:#00E5A0;">→</span> You'll get priority access when we launch in your area</li>
              <li style="font-size:13px;color:#888;display:flex;gap:10px;"><span style="color:#00E5A0;">→</span> Early users get locked-in founding pricing</li>
              <li style="font-size:13px;color:#888;display:flex;gap:10px;"><span style="color:#00E5A0;">→</span> We may reach out for a quick call — your feedback shapes the product</li>
            </ul>
          </div>
          
          <p style="font-size:13px;color:#444;line-height:1.6;">
            Questions? Reply to this email anytime.<br/>
            — The Meldo Team
          </p>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Waitlist API error:", err);
    return NextResponse.json({ error: "Failed to process signup. Please try again." }, { status: 500 });
  }
}
