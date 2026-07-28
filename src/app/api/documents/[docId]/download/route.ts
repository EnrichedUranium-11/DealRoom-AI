import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/server";
import { watermarkPDF } from "@/lib/documents/watermark";
import { logAuditEvent } from "@/lib/audit/logger";

export async function GET(
  req: NextRequest,
  { params }: { params: { docId: string } }
) {
  try {
    const docId = params.docId;
    const buyerEmail = req.nextUrl.searchParams.get("email") || "buyer@firm.com";
    const firmName = req.nextUrl.searchParams.get("firm") || "Authorized Buyer";

    const supabase = createAdminClient();
    const { data: doc } = await supabase
      .from("documents")
      .select("*")
      .eq("id", docId)
      .single();

    if (!doc) {
      return NextResponse.json({ error: "Document not found" }, { status: 404 });
    }

    // Log audit download event
    await logAuditEvent({
      dealId: doc.deal_id,
      eventType: "document_download",
      resourceType: "document",
      resourceId: docId,
      metadata: { documentName: doc.name, recipient: buyerEmail },
    });

    let rawBuffer: Buffer;
    const { data: storageFile } = await supabase.storage
      .from("deal-documents")
      .download(doc.file_path);

    if (storageFile) {
      const ab = await storageFile.arrayBuffer();
      rawBuffer = Buffer.from(ab);
    } else {
      // Fallback pdf template if storage item is not present
      const mockContent = `%PDF-1.4\n1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj 2 0 obj<</Type/Pages/Count 1/Kids[3 0 R]>>endobj 3 0 obj<</Type/Page/MediaBox[0 0 612 792]/Parent 2 0 R/Resources<<>>>>endobj\nxref\n0 4\n0000000000 65535 f\n0000000009 00000 n\n0000000052 00000 n\n0000000101 00000 n\ntrailer<</Size 4/Root 1 0 R>>\nstartxref\n178\n%%EOF`;
      rawBuffer = Buffer.from(mockContent);
    }

    // Apply dynamic watermark
    const watermarkedBuffer = await watermarkPDF(rawBuffer, {
      buyerEmail,
      firmName,
      confidentialityText: doc.name,
    });

    return new Response(new Uint8Array(watermarkedBuffer), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${doc.name.replace(/[^a-zA-Z0-9._-]/g, "_")}"`,
      },
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
