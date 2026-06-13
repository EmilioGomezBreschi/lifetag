import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { google } from "googleapis";

const OAuth2 = google.auth.OAuth2;

function getEnv(name) {
  const v = process.env[name];
  if (!v) throw new Error(`Environment variable ${name} is required`);
  return v;
}

async function createTransport() {
  const clientId = getEnv("GMAIL_CLIENT_ID");
  const clientSecret = getEnv("GMAIL_CLIENT_SECRET");
  const refreshToken = getEnv("GMAIL_REFRESH_TOKEN");
  const user = getEnv("GMAIL_SENDER");

  const oauth2Client = new OAuth2(clientId, clientSecret);
  oauth2Client.setCredentials({ refresh_token: refreshToken });

  const accessTokenResponse = await oauth2Client.getAccessToken();
  const accessToken = accessTokenResponse?.token || accessTokenResponse;

  const transport = nodemailer.createTransport({
    service: "gmail",
    auth: {
      type: "OAuth2",
      user,
      clientId,
      clientSecret,
      refreshToken,
      accessToken,
    },
  });

  return transport;
}

export async function POST(req) {
  try {
    const body = await req.json();

    const name = (body.name || "").trim();
    const email = (body.email || "").trim();
    const message = (body.message || "").trim();

    if (!name || !email || !message) {
      return NextResponse.json({ error: "Todos los campos son obligatorios." }, { status: 400 });
    }

    const transport = await createTransport();

    const recipient = process.env.FEEDBACK_RECIPIENT || process.env.GMAIL_SENDER;

    const mail = {
      from: `${name} <${email}>`,
      to: recipient,
      subject: `Feedback Lifetag de ${name}`,
      text: `Nombre: ${name}\nCorreo: ${email}\n\nMensaje:\n${message}`,
      html: `<p><strong>Nombre:</strong> ${name}</p><p><strong>Correo:</strong> ${email}</p><hr/><p>${message.replace(/\n/g, "<br />")}</p>`,
    };

    await transport.sendMail(mail);

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Error sending feedback:", err);
    return NextResponse.json({ error: err.message || "Error interno" }, { status: 500 });
  }
}
