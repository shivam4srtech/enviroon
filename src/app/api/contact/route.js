import nodemailer from "nodemailer";

export const runtime = "nodejs";

const SUBJECT_OPTIONS = new Set([
  "General Inquiry",
  "Affiliate Partnership",
  "Reforestation Audit",
  "Bug Report",
]);

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function cleanString(value) {
  return typeof value === "string" ? value.trim() : "";
}

function escapeHtml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function validateContactPayload(payload) {
  const values = {
    name: cleanString(payload?.name),
    email: cleanString(payload?.email).toLowerCase(),
    subject: cleanString(payload?.subject),
    message: cleanString(payload?.message),
  };
  const errors = {};

  if (!values.name) {
    errors.name = "Please enter your name.";
  } else if (values.name.length < 2) {
    errors.name = "Name must be at least 2 characters.";
  } else if (values.name.length > 100) {
    errors.name = "Name must be 100 characters or fewer.";
  }

  if (!values.email) {
    errors.email = "Please enter your email address.";
  } else if (!emailPattern.test(values.email)) {
    errors.email = "Please enter a valid email address.";
  } else if (values.email.length > 254) {
    errors.email = "Email must be 254 characters or fewer.";
  }

  if (!values.subject) {
    errors.subject = "Please choose a contact category.";
  } else if (!SUBJECT_OPTIONS.has(values.subject)) {
    errors.subject = "Please choose a valid contact category.";
  }

  if (values.message.length > 2000) {
    errors.message = "Message must be 2,000 characters or fewer.";
  }

  return { values, errors };
}

function getTransportConfig() {
  const host = process.env.MAIL_HOST;
  const port = Number(process.env.MAIL_PORT || 587);
  const user = process.env.MAIL_USERNAME;
  const pass = process.env.MAIL_PASSWORD;
  const adminEmail = process.env.ADMIN_EMAIL;
  const fromAddress = process.env.MAIL_FROM_ADDRESS || user;
  const fromName = process.env.MAIL_FROM_NAME || "Enviroon";

  if (!host || !port || !user || !pass || !adminEmail || !fromAddress) {
    throw new Error("Missing SMTP environment configuration.");
  }

  return {
    adminEmail,
    from: `"${fromName.replace(/"/g, "'")}" <${fromAddress}>`,
    transport: nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
    }),
  };
}

function buildAdminEmail(values) {
  const safeName = escapeHtml(values.name);
  const safeEmail = escapeHtml(values.email);
  const safeSubject = escapeHtml(values.subject);
  const safeMessage = escapeHtml(values.message || "No message provided.");

  return {
    subject: `New Enviroon contact: ${values.subject}`,
    text: [
      "New contact form submission",
      "",
      `Name: ${values.name}`,
      `Email: ${values.email}`,
      `Subject: ${values.subject}`,
      "",
      "Message:",
      values.message || "No message provided.",
    ].join("\n"),
    html: `
      <div style="font-family:Arial,sans-serif;line-height:1.6;color:#1A1A1A">
        <h2 style="color:#0B3D2E;margin-bottom:8px">New contact form submission</h2>
        <p><strong>Name:</strong> ${safeName}</p>
        <p><strong>Email:</strong> ${safeEmail}</p>
        <p><strong>Subject:</strong> ${safeSubject}</p>
        <div style="margin-top:18px;padding:16px;border-left:4px solid #1F7A4D;background:#EAF7EF">
          <strong>Message</strong>
          <p style="white-space:pre-wrap;margin-bottom:0">${safeMessage}</p>
        </div>
      </div>
    `,
  };
}

function buildUserCopyEmail(values) {
  const safeName = escapeHtml(values.name);
  const safeSubject = escapeHtml(values.subject);
  const safeMessage = escapeHtml(values.message || "No message provided.");

  return {
    subject: "We received your Enviroon message",
    text: [
      `Hi ${values.name},`,
      "",
      "Thanks for contacting Enviroon. We received your message and will respond soon.",
      "",
      `Subject: ${values.subject}`,
      "",
      "Your message:",
      values.message || "No message provided.",
    ].join("\n"),
    html: `
      <div style="font-family:Arial,sans-serif;line-height:1.6;color:#1A1A1A">
        <h2 style="color:#0B3D2E;margin-bottom:8px">Your Enviroon message is in good hands</h2>
        <p>Hi ${safeName},</p>
        <p>Thanks for contacting Enviroon. We received your message and will respond soon.</p>
        <p><strong>Subject:</strong> ${safeSubject}</p>
        <div style="margin-top:18px;padding:16px;border-left:4px solid #1F7A4D;background:#EAF7EF">
          <strong>Your message</strong>
          <p style="white-space:pre-wrap;margin-bottom:0">${safeMessage}</p>
        </div>
      </div>
    `,
  };
}

export async function POST(request) {
  let payload;

  try {
    payload = await request.json();
  } catch {
    return Response.json(
      { errors: { form: "Please submit a valid contact form." } },
      { status: 400 }
    );
  }

  const { values, errors } = validateContactPayload(payload);

  if (Object.keys(errors).length > 0) {
    return Response.json({ errors }, { status: 422 });
  }

  try {
    const { adminEmail, from, transport } = getTransportConfig();
    const adminEmailContent = buildAdminEmail(values);
    const userEmailContent = buildUserCopyEmail(values);

    await transport.sendMail({
      from,
      to: adminEmail,
      replyTo: values.email,
      ...adminEmailContent,
    });

    await transport.sendMail({
      from,
      to: values.email,
      replyTo: adminEmail,
      ...userEmailContent,
    });

    return Response.json({
      message: "Your message has been sent successfully.",
    });
  } catch (error) {
    console.error("Contact form email failed:", error);

    return Response.json(
      {
        errors: {
          form: "We could not send your message right now. Please try again in a moment.",
        },
      },
      { status: 500 }
    );
  }
}
