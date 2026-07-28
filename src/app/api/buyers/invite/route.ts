import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/server";
import { sendBuyerInviteEmail } from "@/lib/email/resend";
import { logAuditEvent } from "@/lib/audit/logger";

export async function POST(req: NextRequest) {
  try {
    const { dealId, firmName, contactName, contactEmail, accessLevel = "standard" } = await req.json();

    if (!dealId || !firmName || !contactEmail) {
      return NextResponse.json({ error: "dealId, firmName, and contactEmail are required" }, { status: 400 });
    }

    const supabase = createAdminClient();

    // 1. Insert buyer group
    const { data: group, error: groupError } = await supabase
      .from("buyer_groups")
      .insert({
        deal_id: dealId,
        firm_name: firmName,
        contact_name: contactName || null,
        contact_email: contactEmail,
        status: "invited",
        access_level: accessLevel,
      })
      .select()
      .single();

    if (groupError) {
      throw new Error(`Failed to create buyer group: ${groupError.message}`);
    }

    // 2. Insert initial buyer user
    const { data: user, error: userError } = await supabase
      .from("buyer_users")
      .insert({
        buyer_group_id: group.id,
        deal_id: dealId,
        email: contactEmail,
        name: contactName || null,
        role: "partner",
      })
      .select()
      .single();

    if (userError) {
      throw new Error(`Failed to create buyer user: ${userError.message}`);
    }

    // 3. Send email invite
    const { data: deal } = await supabase.from("deals").select("name").eq("id", dealId).single();
    const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
    const inviteLink = `${appUrl}/deal/${dealId}?token=${user.invite_token}`;

    await sendBuyerInviteEmail({
      email: contactEmail,
      firmName,
      dealName: deal?.name || "Project Data Room",
      inviteLink,
    });

    await logAuditEvent({
      dealId,
      buyerGroupId: group.id,
      eventType: "buyer_invited",
      resourceType: "buyer",
      resourceId: group.id,
      metadata: { firmName, contactEmail },
    });

    return NextResponse.json({ success: true, buyerGroup: group, user });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
