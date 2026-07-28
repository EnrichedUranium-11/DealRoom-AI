import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/server";
import { logAuditEvent } from "@/lib/audit/logger";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File;
    const dealId = formData.get("dealId") as string;
    const category = (formData.get("category") as string) || "general";
    const description = (formData.get("description") as string) || "";

    if (!file || !dealId) {
      return NextResponse.json({ error: "File and dealId are required" }, { status: 400 });
    }

    const supabase = createAdminClient();
    const filePath = `${dealId}/${Date.now()}_${file.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`;

    // Upload to Supabase Storage if bucket exists
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    await supabase.storage.from("deal-documents").upload(filePath, buffer, {
      contentType: file.type,
      upsert: true,
    });

    // Insert database document record
    const { data: doc, error: dbError } = await supabase
      .from("documents")
      .insert({
        deal_id: dealId,
        name: file.name,
        file_path: filePath,
        file_size: file.size,
        mime_type: file.type,
        category: category as any,
        description,
        is_indexed: false,
      })
      .select()
      .single();

    if (dbError) {
      throw new Error(`Database error: ${dbError.message}`);
    }

    // Trigger ingestion process
    try {
      await fetch(`${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/api/ingest`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ documentId: doc.id, dealId }),
      });
    } catch (e) {
      console.warn("Async ingestion trigger deferred");
    }

    await logAuditEvent({
      dealId,
      eventType: "document_upload",
      resourceType: "document",
      resourceId: doc.id,
      metadata: { fileName: file.name, fileSize: file.size, category },
    });

    return NextResponse.json({ success: true, document: doc });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
