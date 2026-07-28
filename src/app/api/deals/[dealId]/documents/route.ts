import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/server";

export async function GET(
  req: NextRequest,
  { params }: { params: { dealId: string } }
) {
  try {
    const dealId = params.dealId;
    const supabase = createAdminClient();

    const { data: documents, error } = await supabase
      .from("documents")
      .select("*")
      .eq("deal_id", dealId)
      .order("uploaded_at", { ascending: false });

    if (error || !documents || documents.length === 0) {
      // Mock document dataset for initial demo deal room
      const mockDocs = [
        {
          id: "doc-1",
          deal_id: dealId,
          name: "Project Atlas - Confidential Information Memorandum (CIM).pdf",
          file_path: "mock/cim.pdf",
          file_size: 14200000,
          mime_type: "application/pdf",
          category: "cim",
          description: "Comprehensive 85-page overview of business, financials, and market positioning.",
          version: 1,
          is_indexed: true,
          page_count: 85,
          uploaded_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        },
        {
          id: "doc-2",
          deal_id: dealId,
          name: "FY2021-FY2023 Historical Financial Model & EBITDA Bridge.pdf",
          file_path: "mock/financials.pdf",
          file_size: 4800000,
          mime_type: "application/pdf",
          category: "financials",
          description: "Audited financial breakdown, revenue by segment, and EBITDA bridge.",
          version: 2,
          is_indexed: true,
          page_count: 24,
          uploaded_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        },
        {
          id: "doc-3",
          deal_id: dealId,
          name: "Legal Vendor Due Diligence Report - Freshfields.pdf",
          file_path: "mock/legal.pdf",
          file_size: 9200000,
          mime_type: "application/pdf",
          category: "legal",
          description: "Vendor legal due diligence covering material contracts and regulatory status.",
          version: 1,
          is_indexed: true,
          page_count: 52,
          uploaded_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        },
        {
          id: "doc-4",
          deal_id: dealId,
          name: "Management Presentation - Strategy & Growth Plan.pdf",
          file_path: "mock/management.pdf",
          file_size: 18500000,
          mime_type: "application/pdf",
          category: "management",
          description: "Executive deck presented during management presentation sessions.",
          version: 1,
          is_indexed: true,
          page_count: 42,
          uploaded_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        },
      ];
      return NextResponse.json({ documents: mockDocs });
    }

    return NextResponse.json({ documents });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
