export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      deals: {
        Row: {
          id: string
          name: string
          company_name: string
          description: string | null
          sector: string | null
          status: 'draft' | 'active' | 'closed'
          seller_name: string | null
          process_type: 'broad_auction' | 'limited_process' | 'bilateral'
          bid_deadline: string | null
          enterprise_value_hint: string | null
          currency: string
          confidentiality_text: string
          ai_provider: 'anthropic' | 'google'
          created_at: string
          updated_at: string
          created_by: string | null
        }
        Insert: {
          id?: string
          name: string
          company_name: string
          description?: string | null
          sector?: string | null
          status?: 'draft' | 'active' | 'closed'
          seller_name?: string | null
          process_type?: 'broad_auction' | 'limited_process' | 'bilateral'
          bid_deadline?: string | null
          enterprise_value_hint?: string | null
          currency?: string
          confidentiality_text?: string
          ai_provider?: 'anthropic' | 'google'
          created_at?: string
          updated_at?: string
          created_by?: string | null
        }
        Update: Partial<Database['public']['Tables']['deals']['Insert']>
      }
      documents: {
        Row: {
          id: string
          deal_id: string
          name: string
          file_path: string
          file_size: number | null
          mime_type: string
          category: 'cim' | 'financials' | 'legal' | 'management' | 'data' | 'general'
          description: string | null
          version: number
          is_indexed: boolean
          page_count: number | null
          uploaded_by: string | null
          uploaded_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          deal_id: string
          name: string
          file_path: string
          file_size?: number | null
          mime_type?: string
          category?: 'cim' | 'financials' | 'legal' | 'management' | 'data' | 'general'
          description?: string | null
          version?: number
          is_indexed?: boolean
          page_count?: number | null
          uploaded_by?: string | null
          uploaded_at?: string
          updated_at?: string
        }
        Update: Partial<Database['public']['Tables']['documents']['Insert']>
      }
    }
  }
}
