import type { APIRoute } from "astro";
import { getSecret } from "astro:env/server";
import { Resend } from "resend";

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  const body = await request.json().catch(() => null);
  const fields = ["name", "email", "subject", "message"] as const;
  if (!fields.every((field) => typeof body?.[field] === "string" && body[field].trim())) {
    return Response.json({ message: "Completa todos los campos." }, { status: 400 });
  }

  const email = body.email.trim();
  if (!/^[^\s@<>(),;]+@[^\s@<>(),;]+\.[^\s@<>(),;]+$/.test(email) || /[\r\n]/.test(body.subject)) {
    return Response.json({ message: "Revisa el correo y el asunto." }, { status: 400 });
  }

  const apiKey = getSecret("RESEND_API_KEY");
  if (!apiKey) {
    console.error("[contact] Falta RESEND_API_KEY en el entorno del servidor.");
    return Response.json({ message: "El envío de correo no está disponible." }, { status: 503 });
  }

  try {
    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from: getSecret("RESEND_FROM_EMAIL") || "onboarding@resend.dev",
      to: ["octav0773@gmail.com"],
      replyTo: email,
      subject: `Portafolio: ${body.subject.trim()}`,
      text: `Nombre: ${body.name.trim()}\nCorreo: ${email}\n\n${body.message.trim()}`,
    });

    if (error || !data?.id) {
      console.error("[contact] Resend:", error?.name, error?.message ?? "Respuesta sin ID");
      return Response.json({ message: "El servicio de correo no aceptó el envío." }, { status: 502 });
    }

    return Response.json({ ok: true, message: "¡Mensaje enviado con éxito!" });
  } catch {
    console.error("[contact] No se pudo completar la solicitud a Resend.");
    return Response.json({ message: "El servicio de correo no está disponible." }, { status: 502 });
  }
};
