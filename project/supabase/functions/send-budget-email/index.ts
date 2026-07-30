const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

const SHOP_EMAIL = "lozexdigital@gmail.com";

interface Attachment {
  filename: string;
  content: string;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    const {
      nombre,
      apellidos,
      empresa,
      email,
      telefono,
      servicio,
      mensaje,
      formOrigen,
      archivos,
    } = await req.json();

    if (!nombre || !email || !telefono || !servicio || !mensaje) {
      return new Response(
        JSON.stringify({ error: "Faltan campos obligatorios" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const resendKey = Deno.env.get("RESEND_API_KEY");
    if (!resendKey) {
      return new Response(
        JSON.stringify({ error: "RESEND_API_KEY no configurada" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const nombreCompleto = [nombre, apellidos].filter(Boolean).join(" ");
    const empresaLine = empresa ? `Empresa: ${empresa}\n` : "";
    const fecha = new Date().toLocaleString("es-ES", {
      timeZone: "Europe/Madrid",
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

    const fileCount = Array.isArray(archivos) ? archivos.length : 0;
    const archivosSection =
      fileCount > 0
        ? `\nArchivos adjuntos (${fileCount}):\n${archivos
            .map((a: Attachment, i: number) => `  ${i + 1}. ${a.filename}`)
            .join("\n")}\n`
        : "";

    const emailBody = `Nueva solicitud de presupuesto recibida:

Nombre: ${nombreCompleto}
${empresaLine}Email: ${email}
Teléfono: ${telefono}
Servicio: ${servicio}
Fecha y hora: ${fecha}
Formulario: ${formOrigen || "Formulario de presupuesto"}

Mensaje:
${mensaje}
${archivosSection}`;

    const emailPayload: Record<string, unknown> = {
      from: "Cecolor Web <onboarding@resend.dev>",
      to: [SHOP_EMAIL],
      subject: `Nueva solicitud de presupuesto - ${servicio}`,
      text: emailBody,
      reply_to: email,
    };

    if (fileCount > 0) {
      emailPayload.attachments = archivos.map((a: Attachment) => ({
        filename: a.filename,
        content: a.content,
      }));
    }

    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(emailPayload),
    });

    if (!resendResponse.ok) {
      const errText = await resendResponse.text();
      return new Response(
        JSON.stringify({ error: "Error al enviar el correo", detail: errText }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    return new Response(
      JSON.stringify({ success: true }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ error: err.message }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
