const nodemailer = require('nodemailer');
const fs = require('fs');

const RECIPIENT_EMAIL = 'helloterminallabs@gmail.com';

async function sendEmailNotification(subject, formDataPayload, htmlContent, excelPath) {
  // 1. Dispatch via Web3Forms API to helloterminallabs@gmail.com
  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: process.env.WEB3FORMS_ACCESS_KEY || '05df4fbf-0c67-4e63-8a30-22c608f65809',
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

  // 2. Dispatch via Nodemailer if SMTP credentials are provided in .env
  const smtpUser = process.env.SMTP_USER || RECIPIENT_EMAIL;
  const smtpPass = process.env.SMTP_PASS || '';

  if (smtpPass) {
    try {
      const transporter = nodemailer.createTransport({
        service: 'gmail',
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
        attachments: excelPath && fs.existsSync(excelPath)
          ? [{ filename: 'submissions.xlsx', path: excelPath }]
          : [],
      };

      await transporter.sendMail(mailOptions);
      console.log('[Email Service Nodemailer] Sent successfully to', RECIPIENT_EMAIL);
    } catch (err) {
      console.error('[Email Service Nodemailer Error]:', err.message);
    }
  }
}

module.exports = {
  sendEmailNotification,
  RECIPIENT_EMAIL,
};
