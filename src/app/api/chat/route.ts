import { NextRequest, NextResponse } from "next/server";
import { processDiligenceQuery } from "@/lib/ai/rag";
import { logAuditEvent } from "@/lib/audit/logger";
import { createAdminClient } from "@/lib/supabase/server";

export async function POST(req: NextRequest) {
  try {
    const { dealId, query, buyerGroupId, userId } = await req.json();

    if (!dealId || !query) {
      return NextResponse.json({ error: "dealId and query are required" }, { status: 400 });
    }

    // Get deal info for provider & company name
    const supabase = createAdminClient();
    const { data: deal } = await supabase
      .from("deals")
      .select("name, company_name, ai_provider")
      .eq("id", dealId)
      .single();

    const dealName = deal?.name || "Project Data Room";
    const companyName = deal?.company_name || "Target Company";
    const provider = deal?.ai_provider || "anthropic";

    // Set up Server-Sent Events (SSE) streaming
    const encoder = new TextEncoder();
    const stream = new TransformStream();
    const writer = stream.writable.getWriter();

    // Log query audit event
    await logAuditEvent({
      dealId,
      buyerGroupId,
      clerkUserId: userId,
      eventType: "chat_query",
      resourceType: "chat",
      metadata: { queryLength: query.length, provider },
    });

    // Execute streaming RAG pipeline in background
    (async () => {
      try {
        const result = await processDiligenceQuery(
          dealId,
          dealName,
          companyName,
          query,
          provider,
          async (textChunk) => {
            const dataStr = `data: ${JSON.stringify({ text: textChunk })}\n\n`;
            await writer.write(encoder.encode(dataStr));
          }
        );

        // Send final payload with citations and escalation flags
        const finalPayload = `data: ${JSON.stringify({
          done: true,
          citations: result.citations,
          confidence: result.confidence,
          wasEscalated: result.shouldEscalate,
          escalationReason: result.escalationReason,
        })}\n\n`;
        await writer.write(encoder.encode(finalPayload));
      } catch (err: any) {
        const errPayload = `data: ${JSON.stringify({ error: err.message })}\n\n`;
        await writer.write(encoder.encode(errPayload));
      } finally {
        await writer.close();
      }
    })();

    return new Response(stream.readable, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
