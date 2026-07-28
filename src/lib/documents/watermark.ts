import { PDFDocument, rgb, degrees, StandardFonts } from "pdf-lib";

export interface WatermarkOptions {
  buyerEmail: string;
  firmName?: string;
  confidentialityText?: string;
}

export async function watermarkPDF(
  pdfBuffer: Buffer,
  options: WatermarkOptions
): Promise<Buffer> {
  try {
    const pdfDoc = await PDFDocument.load(pdfBuffer);
    const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
    const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
    const pages = pdfDoc.getPages();

    const timestamp = new Date().toISOString().split("T")[0];
    const watermarkText = `CONFIDENTIAL — PREPARED FOR ${options.buyerEmail.toUpperCase()} (${
      options.firmName || "AUTHORIZED BUYER"
    }) — ${timestamp}`;

    for (const page of pages) {
      const { width, height } = page.getSize();

      // Diagonal watermark string
      page.drawText(watermarkText, {
        x: width / 6,
        y: height / 2,
        size: Math.max(10, Math.min(16, width / 40)),
        font: fontBold,
        color: rgb(0.78, 0.65, 0.3), // Gold watermark
        opacity: 0.18,
        rotate: degrees(35),
      });

      // Bottom footer security banner
      page.drawRectangle({
        x: 0,
        y: 0,
        width,
        height: 20,
        color: rgb(0.06, 0.06, 0.05),
      });

      page.drawText(`DEALROOM SECURITY LOGGED — RECIPIENT: ${options.buyerEmail}`, {
        x: 15,
        y: 6,
        size: 8,
        font: font,
        color: rgb(0.78, 0.65, 0.3),
      });
    }

    const modifiedPdfBytes = await pdfDoc.save();
    return Buffer.from(modifiedPdfBytes);
  } catch (error) {
    console.error("PDF Watermarking failed:", error);
    return pdfBuffer;
  }
}
