/**
 * Google Sheets / Google Drive Integration Service
 * Automatically syncs form submissions to a live Google Sheet on Google Drive.
 */

async function syncToGoogleSheets(submissionType, dataRow) {
  const googleSheetsWebhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL || "";

  if (!googleSheetsWebhookUrl) {
    console.log("[Google Sheets Sync] Webhook URL not set in environment. Skipping remote Google Sheet sync.");
    return;
  }

  try {
    const response = await fetch(googleSheetsWebhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        type: submissionType,
        ...dataRow,
      }),
    });

    const result = await response.json();
    console.log("[Google Sheets Sync Success]:", result);
  } catch (err) {
    console.error("[Google Sheets Sync Error]:", err.message);
  }
}

module.exports = {
  syncToGoogleSheets,
};
