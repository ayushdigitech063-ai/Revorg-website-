const nodemailer = require('nodemailer');

/**
 * Send corporate enquiry notification email via Brevo (SMTP key or REST API key).
 * Reads credentials from environment variables so secrets are never committed.
 */
async function sendEnquiryEmail(enquiry) {
  const key = process.env.BREVO_SMTP_KEY || process.env.BREVO_API_KEY || '';
  if (!key) {
    console.warn('[Brevo] BREVO_SMTP_KEY / BREVO_API_KEY not configured. Skipping email.');
    return;
  }

  const receiverEmail = process.env.ENQUIRY_RECEIVER_EMAIL || 'Info.revorg@gmail.com';
  const senderEmail = process.env.BREVO_SENDER_EMAIL || 'Info.revorg@gmail.com';
  const senderName = process.env.BREVO_SENDER_NAME || 'REVORG Corporate Gifting';

  const subject = `New Corporate Enquiry from ${enquiry.name || 'Website Visitor'}${
    enquiry.company ? ` (${enquiry.company})` : ''
  }`;

  const htmlContent = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e4ddcf; border-radius: 12px; overflow: hidden;">
      <div style="background: #0b351e; color: #faf6ee; padding: 20px 24px;">
        <h2 style="margin: 0; font-size: 18px;">New Corporate Gifting Enquiry</h2>
        <p style="margin: 4px 0 0; font-size: 12px; color: #c5b99f;">REVORG Website Lead Notification</p>
      </div>
      <div style="padding: 24px; background: #ffffff; color: #17251b; font-size: 14px; line-height: 1.6;">
        <table style="width: 100%; border-collapse: collapse;">
          <tr><td style="padding: 6px 0; font-weight: bold; width: 140px;">Name:</td><td>${enquiry.name || '-'}</td></tr>
          <tr><td style="padding: 6px 0; font-weight: bold;">Email:</td><td>${enquiry.email || '-'}</td></tr>
          <tr><td style="padding: 6px 0; font-weight: bold;">Phone / WhatsApp:</td><td>${enquiry.phone || '-'}</td></tr>
          <tr><td style="padding: 6px 0; font-weight: bold;">Company:</td><td>${enquiry.company || '-'}</td></tr>
          <tr><td style="padding: 6px 0; font-weight: bold;">Category / Product:</td><td>${enquiry.category || enquiry.product || '-'}</td></tr>
          <tr><td style="padding: 6px 0; font-weight: bold;">Quantity:</td><td>${enquiry.quantity || '-'}</td></tr>
          <tr><td style="padding: 6px 0; font-weight: bold;">Budget:</td><td>${enquiry.budget || '-'}</td></tr>
        </table>
        <div style="margin-top: 16px; padding: 12px 16px; background: #faf6ee; border-left: 3px solid #0b351e; border-radius: 6px;">
          <strong>Message / Requirements:</strong><br/>
          ${String(enquiry.message || '-').replace(/\n/g, '<br/>')}
        </div>
      </div>
    </div>
  `;

  // 1. If REST API Key (xkeysib-...)
  if (key.startsWith('xkeysib-')) {
    const res = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'api-key': key,
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        sender: { name: senderName, email: senderEmail },
        to: [{ email: receiverEmail }],
        replyTo: enquiry.email ? { email: enquiry.email, name: enquiry.name || undefined } : undefined,
        subject,
        htmlContent,
      }),
    });
    if (!res.ok) {
      const errText = await res.text();
      throw new Error(`Brevo API error (${res.status}): ${errText}`);
    }
    return;
  }

  // 2. If SMTP Key (xsmtpsib-...)
  const smtpUser = process.env.BREVO_SMTP_USER || senderEmail;
  const transporter = nodemailer.createTransport({
    host: 'smtp-relay.brevo.com',
    port: 587,
    secure: false,
    auth: {
      user: smtpUser,
      pass: key,
    },
  });

  await transporter.sendMail({
    from: `"${senderName}" <${senderEmail}>`,
    to: receiverEmail,
    replyTo: enquiry.email || undefined,
    subject,
    html: htmlContent,
  });
}

module.exports = { sendEnquiryEmail };
