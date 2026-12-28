import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

interface ContactRequest {
  method?: string;
  body?: { name?: string; email?: string; company?: string; message?: string };
}

interface ContactResponse {
  status(code: number): { json(body: unknown): unknown };
}

export default async function handler(req: ContactRequest, res: ContactResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { name, email, company, message } = req.body ?? {};

  if (!name || !email || !message) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  try {
    const { error } = await resend.emails.send({
      from: "Thomas Geiger Contact <onboarding@resend.dev>",
      to: "thomasgeigernc@gmail.com",
      replyTo: email,
      subject: `Portfolio inquiry — ${name}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Company: ${company || "—"}`,
        "",
        message,
      ].join("\n"),
    });

    // The SDK reports rejected sends in the result instead of throwing.
    if (error) throw error;

    return res.status(200).json({ success: true });
  } catch (err) {
    console.error("Resend error:", err);
    return res.status(500).json({ error: "Failed to send message" });
  }
}
