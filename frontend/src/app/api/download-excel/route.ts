import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const EXCEL_PUBLIC_PATH = path.join(process.cwd(), "public", "submissions.xlsx");
const EXCEL_PARENT_PATH = path.join(process.cwd(), "..", "submissions.xlsx");

export async function GET() {
  let targetPath = "";

  if (fs.existsSync(EXCEL_PUBLIC_PATH)) {
    targetPath = EXCEL_PUBLIC_PATH;
  } else if (fs.existsSync(EXCEL_PARENT_PATH)) {
    targetPath = EXCEL_PARENT_PATH;
  }

  if (!targetPath) {
    return new NextResponse(
      "No form submissions recorded yet. Once a user submits the Contact or Join Us form, the Excel file will be generated automatically.",
      { status: 404 }
    );
  }

  const fileBuffer = fs.readFileSync(targetPath);

  return new NextResponse(fileBuffer, {
    status: 200,
    headers: {
      "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Content-Disposition": 'attachment; filename="submissions.xlsx"',
    },
  });
}
