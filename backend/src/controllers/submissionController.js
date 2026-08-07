const fs = require('fs');
const { saveSubmissionToExcel, getExcelFilePath } = require('../services/excelService');
const { sendEmailNotification } = require('../services/emailService');
const { syncToGoogleSheets } = require('../services/googleSheetsService');

async function handleContactSubmission(req, res) {
  try {
    const { name, email, phone, company, service, timeline, budget, message } = req.body;
    const timestamp = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });

    const submissionData = {
      Timestamp: timestamp,
      'Full Name': name || 'N/A',
      'Email Address': email || 'N/A',
      'Phone Number': phone || 'N/A',
      Company: company || 'N/A',
      Service: service || 'N/A',
      Timeline: timeline || 'N/A',
      Budget: budget || 'N/A',
      Message: message || 'N/A',
    };

    // 1. Save to Excel
    saveSubmissionToExcel('Contact_Submissions', submissionData);

    // 2. Sync to Google Drive / Google Sheets
    await syncToGoogleSheets('Contact_Submission', submissionData);

    // 3. Format Email
    const htmlEmail = `
      <div style="font-family: Arial; padding: 20px;">
        <h2 style="color:#0F8B8D;">📬 New Contact Lead</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Company:</strong> ${company}</p>
        <p><strong>Service:</strong> ${service}</p>
        <p><strong>Budget:</strong> ${budget}</p>
        <p><strong>Message:</strong> ${message || 'N/A'}</p>
        <p><strong>Submitted At:</strong> ${timestamp}</p>
      </div>
    `;

    const excelPath = getExcelFilePath();
    await sendEmailNotification(`[Terminal Labs Lead] ${name} - ${service}`, submissionData, htmlEmail, excelPath);

    return res.status(200).json({
      success: true,
      message: 'Contact submission recorded in Excel, synced to Google Drive/Sheets, and email notification sent.',
    });
  } catch (err) {
    console.error('[Contact Controller Error]:', err);
    return res.status(500).json({ success: false, error: err.message });
  }
}

async function handleJoinUsSubmission(req, res) {
  try {
    const { fullName, email, phone, position, reason } = req.body;
    const timestamp = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });

    const submissionData = {
      Timestamp: timestamp,
      'Full Name': fullName || 'N/A',
      'Email Address': email || 'N/A',
      'Phone Number': phone || 'N/A',
      'Position Applied For': position || 'N/A',
      'Why Join Us': reason || 'N/A',
    };

    // 1. Save to Excel
    saveSubmissionToExcel('Career_Submissions', submissionData);

    // 2. Sync to Google Drive / Google Sheets
    await syncToGoogleSheets('Career_Submission', submissionData);

    // 3. Format Email
    const htmlEmail = `
      <div style="font-family: Arial; padding: 20px;">
        <h2 style="color:#0F8B8D;">💼 New Job Application</h2>
        <p><strong>Name:</strong> ${fullName}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Position:</strong> ${position}</p>
        <p><strong>Reason:</strong> ${reason || 'N/A'}</p>
        <p><strong>Submitted At:</strong> ${timestamp}</p>
      </div>
    `;

    const excelPath = getExcelFilePath();
    await sendEmailNotification(`[Terminal Labs Job Application] ${fullName} - ${position}`, submissionData, htmlEmail, excelPath);

    return res.status(200).json({
      success: true,
      message: 'Candidate application recorded in Excel, synced to Google Drive/Sheets, and email notification sent.',
    });
  } catch (err) {
    console.error('[Join-Us Controller Error]:', err);
    return res.status(500).json({ success: false, error: err.message });
  }
}

async function handleExcelDownload(req, res) {
  const filePath = getExcelFilePath();
  if (!filePath || !fs.existsSync(filePath)) {
    return res.status(404).send('No submissions spreadsheet found yet.');
  }

  res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
  res.setHeader('Content-Disposition', 'attachment; filename="submissions.xlsx"');
  const readStream = fs.createReadStream(filePath);
  readStream.pipe(res);
}

module.exports = {
  handleContactSubmission,
  handleJoinUsSubmission,
  handleExcelDownload,
};
