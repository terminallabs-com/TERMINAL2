const nodemailer = require('nodemailer');
const fs = require('fs');

const RECIPIENT_EMAIL = 'terminallabs@zohomail.in';

async function sendEmailNotification(subject, formDataPayload, htmlContent, excelPath) {
  // 1. Dispatch via Web3Forms API
  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: process.env.WEB3FORMS_ACCESS_KEY,
        email_to: RECIPIENT_EMAIL,
        subject: subject,
        from_name: 'Terminal Labs Backend API',
        ...formDataPayload,
      }),
    });

    const result = await response.json();
    console.log('[Email Service Web3Forms Result]:', result);
  } catch (err) {
    console.error('[Email Service Web3Forms Error]:', err.message);
  }

  // 2. Dispatch via Zoho Mail SMTP
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;

  if (smtpUser && smtpPass) {
    try {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST || 'smtp.zoho.com',
        port: Number(process.env.SMTP_PORT || 465),
        secure: true, // true for port 465
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      const mailOptions = {
        from: `"Terminal Labs" <${smtpUser}>`,
        to: RECIPIENT_EMAIL,
        subject: subject,
        html: htmlContent,
        attachments:
          excelPath && fs.existsSync(excelPath)
            ? [
                {
                  filename: 'submissions.xlsx',
                  path: excelPath,
                },
              ]
            : [],
      };

      await transporter.sendMail(mailOptions);

      console.log(
        '[Email Service Zoho SMTP] Sent successfully to',
        RECIPIENT_EMAIL
      );
    } catch (err) {
      console.error('[Email Service Zoho SMTP Error]:', err.message);
    }
  } else {
    console.warn(
      '[Email Service Zoho SMTP] SMTP_USER or SMTP_PASS is not configured'
    );
  }
}

module.exports = {
  sendEmailNotification,
  RECIPIENT_EMAIL,
};