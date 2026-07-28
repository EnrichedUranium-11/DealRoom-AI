import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/server";
import { sendEscalationNotification } from "@/lib/email/resend";
import { logAuditEvent } from "@/lib/audit/logger";

export async function POST(req: NextRequest) {
  try {
    const { dealId, buyerGroupId, question, context } = await req.json();

    if (!dealId || !question) {
      return NextResponse.json({ error: "dealId and question required" }, { status: 400 });
    }

    const supabase = createAdminClient();

    const { data: escalation, error } = await supabase
      .from("escalations")
      .insert({
        deal_id: dealId,
        buyer_group_id: buyerGroupId || null,
        question,
        context: context || null,
        status: "open",
        priority: "normal",
      })
      .select()
      .single();

    if (error) {
      throw new Error(`Failed to create escalation: ${error.message}`);
    }

    // Fetch deal name for email notice
    const { data: deal } = await supabase.from("deals").select("name").eq("id", dealId).single();
    const { data: buyer } = buyerGroupId
      ? await supabase.from("buyer_groups").select("firm_name").eq("id", buyerGroupId).single()
      : { data: null };

    await sendEscalationNotification({
      dealName: deal?.name || "Deal Room",
      buyerFirm: buyer?.firm_name || "Prospective Buyer",
      question,
      escalationId: escalation.id,
    });

    await logAuditEvent({
      dealId,
      buyerGroupId,
      eventType: "chat_escalation",
      resourceType: "escalation",
      resourceId: escalation.id,
      metadata: { question },
    });

    return NextResponse.json({ success: true, escalation });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
