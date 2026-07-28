import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/server";

export async function GET(
  req: NextRequest,
  { params }: { params: { dealId: string } }
) {
  try {
    const dealId = params.dealId;
    const supabase = createAdminClient();

    const { data: deal, error } = await supabase
      .from("deals")
      .select("*")
      .eq("id", dealId)
      .single();

    if (error || !deal) {
      // Mock fallback deal for display if database item not present
      return NextResponse.json({
        deal: {
          id: dealId,
          name: "Project Atlas",
          company_name: "Skroutz S.A.",
          description: "Leading E-Commerce & Logistics Platform in Southeast Europe",
          sector: "Technology / Logistics",
          status: "active",
          seller_name: "CVC Capital Partners",
          process_type: "broad_auction",
          bid_deadline: "2026-09-30T17:00:00Z",
          enterprise_value_hint: "€600M - €800M",
          currency: "EUR",
          confidentiality_text: "STRICTLY PRIVATE AND CONFIDENTIAL. Provided solely for evaluating Project Atlas.",
          ai_provider: "anthropic",
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        },
      });
    }

    return NextResponse.json({ deal });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
