import nodemailer from "nodemailer";

interface SendEmailInput {
  to: string;
  subject: string;
  html: string;
}

async function sendWithResend({ to, subject, html }: SendEmailInput) {
  const { Resend } = await import("resend");
  const resend = new Resend(process.env.RESEND_API_KEY);

  await resend.emails.send({
    from: process.env.EMAIL_FROM ?? "Diggiart <no-reply@example.com>",
    to,
    subject,
    html,
  });
}

async function sendWithSmtp({ to, subject, html }: SendEmailInput) {
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT ?? 587),
    secure: Number(process.env.SMTP_PORT ?? 587) === 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASSWORD,
    },
  });

  await transporter.sendMail({
    from: process.env.EMAIL_FROM ?? "Diggiart <no-reply@example.com>",
    to,
    subject,
    html,
  });
}

export async function sendEmail(input: SendEmailInput) {
  const provider = process.env.EMAIL_PROVIDER ?? "resend";

  try {
    if (provider === "smtp") {
      await sendWithSmtp(input);
    } else {
      await sendWithResend(input);
    }
  } catch (error) {
    console.error("E-posta gönderilemedi:", error);
  }
}

export function publishedInvitationEmail({
  brideName,
  groomName,
  inviteUrl,
}: {
  brideName: string;
  groomName: string;
  inviteUrl: string;
}) {
  return {
    subject: "Davetiyeniz yayında! 🎉",
    html: `
      <div style="font-family: sans-serif; max-width: 480px; margin: 0 auto;">
        <h1 style="color:#c94a5c;">Tebrikler ${brideName} &amp; ${groomName}!</h1>
        <p>Ödemeniz alındı ve davetiyeniz yayınlandı. Aşağıdaki linkten davetiyenize ulaşabilir, davetlilerinizle paylaşabilirsiniz:</p>
        <p><a href="${inviteUrl}" style="color:#c94a5c;">${inviteUrl}</a></p>
        <p>RSVP yanıtlarınızı dashboard üzerinden takip edebilirsiniz.</p>
      </div>
    `,
  };
}
