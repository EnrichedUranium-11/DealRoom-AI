import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/server";

export async function GET() {
  try {
    const supabase = createAdminClient();
    const { data: deals, error } = await supabase
      .from("deals")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      throw new Error(error.message);
    }

    return NextResponse.json({ deals: deals || [] });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, company_name, description, sector, process_type, enterprise_value_hint, ai_provider } = body;

    if (!name || !company_name) {
      return NextResponse.json({ error: "name and company_name required" }, { status: 400 });
    }

    const supabase = createAdminClient();
    const { data: deal, error } = await supabase
      .from("deals")
      .insert({
        name,
        company_name,
        description: description || null,
        sector: sector || "Technology",
        status: "active",
        process_type: process_type || "broad_auction",
        enterprise_value_hint: enterprise_value_hint || null,
        ai_provider: ai_provider || "anthropic",
      })
      .select()
      .single();

    if (error) {
      throw new Error(error.message);
    }

    return NextResponse.json({ success: true, deal });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
