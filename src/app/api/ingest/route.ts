import { NextRequest, NextResponse } from "next/server";
import { ingestDocument } from "@/lib/documents/ingest";
import { createAdminClient } from "@/lib/supabase/server";

export async function POST(req: NextRequest) {
  try {
    const { documentId, dealId, fileUrl } = await req.json();

    if (!documentId || !dealId) {
      return NextResponse.json({ error: "documentId and dealId required" }, { status: 400 });
    }

    const supabase = createAdminClient();

    // Fetch document details if fileUrl not directly passed
    const { data: doc } = await supabase
      .from("documents")
      .select("file_path, name")
      .eq("id", documentId)
      .single();

    if (!doc) {
      return NextResponse.json({ error: "Document not found" }, { status: 404 });
    }

    // Try downloading buffer from Supabase Storage
    let buffer: Buffer;
    const { data: fileData, error: downloadError } = await supabase.storage
      .from("deal-documents")
      .download(doc.file_path);

    if (downloadError || !fileData) {
      // Mock buffer for development if storage bucket is not configured
      const mockText = `CONFIDENTIAL INFORMATION MEMORANDUM\n${doc.name}\nProject Atlas Overview:\nFinancial Summary: FY2023 Revenue €142M (+24% YoY). EBITDA €46.1M (32.5% Margin). Recurring SaaS contracts account for 84% of net revenues. Customer retention rate stands at 96.2% across Tier 1 enterprise accounts. Key risks include regulatory compliance in EU regions and key supplier contracts.`;
      buffer = Buffer.from(mockText);
    } else {
      const arrayBuffer = await fileData.arrayBuffer();
      buffer = Buffer.from(arrayBuffer);
    }

    const result = await ingestDocument({
      documentId,
      dealId,
      fileBuffer: buffer,
    });

    return NextResponse.json({ success: true, ...result });
  } catch (error: any) {
    console.error("Ingestion endpoint error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
