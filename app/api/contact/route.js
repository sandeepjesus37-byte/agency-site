import { Resend } from "resend";

export async function POST(request) {
  const { name, email, message } = await request.json();

  // Check again on the server. Never trust the browser alone.
  if (!name || !email || !email.includes("@") || !message || message.trim().length < 10) {
    return Response.json({ error: "Invalid input" }, { status: 400 });
  }

  const resend = new Resend(process.env.RESEND_API_KEY);
  const { error } = await resend.emails.send({
    from: "Bright Build Studio <onboarding@resend.dev>",
    to: process.env.CONTACT_TO_EMAIL,
    replyTo: email,
    subject: `New enquiry from ${name}`,
    text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
  });

  if (error) {
     console.log("Resend error:", error);
    return Response.json({ error: "Could not send" }, { status: 500 });
  }
  return Response.json({ ok: true });
}