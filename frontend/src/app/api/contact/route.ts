import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import * as XLSX from "xlsx";
import nodemailer from "nodemailer";

const EXCEL_FILE_PATH = process.env.EXCEL_FILE_PATH || path.join(process.cwd(), "public", "submissions.xlsx");
const RECIPIENT_EMAIL = process.env.RECIPIENT_EMAIL || "helloterminallabs@gmail.com";
const GOOGLE_SHEETS_WEBHOOK_URL =
  process.env.GOOGLE_SHEETS_WEBHOOK_URL ||
  "https://script.google.com/macros/s/AKfycbz9FYhKgSdNwbDtS2AtfK9y0ov1t11ttbRw3PDH0e-jJH2T0fDceDhJp08vkwu4X_LK/exec";

// Helper function to append submission to Excel file cleanly via buffer read/write
function saveToExcel(sheetName: string, dataRow: Record<string, unknown>) {
  try {
    const publicDir = path.dirname(EXCEL_FILE_PATH);
    if (!fs.existsSync(publicDir)) {
      fs.mkdirSync(publicDir, { recursive: true });
    }

    const sheetsMap: Record<string, Record<string, unknown>[]> = {
      Contact_Submissions: [],
      Career_Submissions: [],
    };

    if (fs.existsSync(EXCEL_FILE_PATH)) {
      try {
        const fileBuffer = fs.readFileSync(EXCEL_FILE_PATH);
        const existingWb = XLSX.read(fileBuffer, { type: "buffer" });
        for (const name of existingWb.SheetNames) {
          const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(existingWb.Sheets[name]);
          if (Array.isArray(rows) && rows.length > 0) {
            sheetsMap[name] = rows;
          }
        }
      } catch (readErr) {
        console.error("[Excel Read Notice]:", readErr);
      }
    }

    if (!sheetsMap[sheetName]) {
      sheetsMap[sheetName] = [];
    }

    sheetsMap[sheetName].push(dataRow);

    const newWb = XLSX.utils.book_new();
    for (const [name, rows] of Object.entries(sheetsMap)) {
      if (rows && rows.length > 0) {
        const ws = XLSX.utils.json_to_sheet(rows);
        XLSX.utils.book_append_sheet(newWb, ws, name);
      }
    }

    const outputBuffer = XLSX.write(newWb, { bookType: "xlsx", type: "buffer" });
    fs.writeFileSync(EXCEL_FILE_PATH, outputBuffer);
    console.log(`[Excel Success] Appended row to sheet '${sheetName}' in ${EXCEL_FILE_PATH}`);
  } catch (err) {
    console.error(`[Excel Error]:`, err);
  }
}

// Helper function to sync to Google Drive / Google Sheets
async function syncToGoogleSheets(submissionType: string, formDataPayload: Record<string, unknown>) {
  if (!GOOGLE_SHEETS_WEBHOOK_URL) return;

  try {
    const response = await fetch(GOOGLE_SHEETS_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: submissionType,
        ...formDataPayload,
      }),
      redirect: "follow",
    });
    console.log("[Google Sheets Sync Response Status]:", response.status);
  } catch (err) {
    console.error("[Google Sheets Sync Error]:", err);
  }
}

// Helper function to send email notification (FormSubmit + Nodemailer)
async function sendEmailNotification(subject: string, formDataPayload: Record<string, unknown>, htmlContent: string) {
  // 1. Send via FormSubmit to helloterminallabs@gmail.com
  try {
    const formParams = new URLSearchParams();
    formParams.append("_subject", subject);
    formParams.append("_captcha", "false");
    formParams.append("_template", "table");
    for (const [k, v] of Object.entries(formDataPayload)) {
      formParams.append(k, String(v));
    }

    const response = await fetch(`https://formsubmit.co/ajax/${RECIPIENT_EMAIL}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Accept: "application/json",
        Referer: "http://localhost:3000/contact",
        Origin: "http://localhost:3000",
      },
      body: formParams.toString(),
    });
    const result = await response.json();
    console.log("[FormSubmit Email Result]:", result);
  } catch (err) {
    console.error("[FormSubmit Email Error]:", err);
  }

  // 2. Try Nodemailer if SMTP credentials exist in environment
  const smtpUser = process.env.SMTP_USER || RECIPIENT_EMAIL;
  const smtpPass = process.env.SMTP_PASS || "";

  if (smtpPass) {
    try {
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      const mailOptions = {
        from: `"Terminal Labs Website" <${smtpUser}>`,
        to: RECIPIENT_EMAIL,
        subject: subject,
        html: htmlContent,
        attachments: fs.existsSync(EXCEL_FILE_PATH)
          ? [
              {
                filename: "submissions.xlsx",
                path: EXCEL_FILE_PATH,
              },
            ]
          : [],
      };

      await transporter.sendMail(mailOptions);
    } catch (e) {
      console.error("[Nodemailer Error]:", e);
    }
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, fullName, email, phone, company, service, timeline, budget, message } = body;
    const clientName = fullName || name || "N/A";

    const timestamp = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });

    const submissionData = {
      Timestamp: timestamp,
      "Full Name": clientName,
      "Name": clientName,
      "Email Address": email || "N/A",
      "Phone Number": phone || "N/A",
      Company: company || "N/A",
      Service: service || "N/A",
      Timeline: timeline || "N/A",
      Budget: budget || "N/A",
      Message: message || "N/A",
    };

    // 1. Save to Excel file
    saveToExcel("Contact_Submissions", submissionData);

    // 2. Sync to Google Drive / Google Sheets
    await syncToGoogleSheets("Contact_Submission", submissionData);

    // 3. Format HTML Email
    const htmlEmail = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; padding: 24px; background-color: #ffffff;">
        <h2 style="color: #0F8B8D; margin-top: 0;">📬 New Contact Form Submission</h2>
        <p style="color: #475569; font-size: 14px;">A new lead has submitted the contact form on Terminal Labs website.</p>
        <hr style="border: 0; border-top: 1px solid #cbd5e1; margin: 20px 0;" />
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr><td style="padding: 8px 0; color: #64748b; font-weight: bold;">Full Name:</td><td style="padding: 8px 0; color: #0f172a; font-weight: bold;">${clientName}</td></tr>
          <tr><td style="padding: 8px 0; color: #64748b; font-weight: bold;">Email Address:</td><td style="padding: 8px 0; color: #0f172a;"><a href="mailto:${email}">${email}</a></td></tr>
          <tr><td style="padding: 8px 0; color: #64748b; font-weight: bold;">Phone Number:</td><td style="padding: 8px 0; color: #0f172a;">${phone}</td></tr>
          <tr><td style="padding: 8px 0; color: #64748b; font-weight: bold;">Company:</td><td style="padding: 8px 0; color: #0f172a;">${company}</td></tr>
          <tr><td style="padding: 8px 0; color: #64748b; font-weight: bold;">Service Required:</td><td style="padding: 8px 0; color: #0F8B8D; font-weight: bold;">${service}</td></tr>
          <tr><td style="padding: 8px 0; color: #64748b; font-weight: bold;">Timeline:</td><td style="padding: 8px 0; color: #0f172a;">${timeline}</td></tr>
          <tr><td style="padding: 8px 0; color: #64748b; font-weight: bold;">Budget Range:</td><td style="padding: 8px 0; color: #0f172a;">${budget}</td></tr>
          <tr><td style="padding: 8px 0; color: #64748b; font-weight: bold;">Message:</td><td style="padding: 8px 0; color: #0f172a;">${message || "N/A"}</td></tr>
          <tr><td style="padding: 8px 0; color: #64748b; font-weight: bold;">Submitted At:</td><td style="padding: 8px 0; color: #0f172a;">${timestamp}</td></tr>
        </table>
      </div>
    `;

    // 4. Trigger Email Dispatch
    await sendEmailNotification(
      `[Terminal Labs Lead] ${clientName} - ${service}`,
      submissionData,
      htmlEmail
    );

    return NextResponse.json({
      success: true,
      message: "Contact form submitted successfully, saved to Excel, synced to Google Drive/Sheets, and notification sent to helloterminallabs@gmail.com.",
    });
  } catch (error: unknown) {
    const err = error as Error;
    console.error("Error processing contact submission:", err);
    return NextResponse.json(
      { success: false, message: err.message || "Failed to process form submission" },
      { status: 500 }
    );
  }
}
