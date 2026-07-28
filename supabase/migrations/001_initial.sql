-- Enable extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS vector;

-- ══════════════════════════════════════════════
-- DEALS
-- ══════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS deals (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name            TEXT NOT NULL,                          -- "Project Atlas"
  company_name    TEXT NOT NULL,                          -- "Skroutz S.A."
  description     TEXT,
  sector          TEXT,                                   -- "Technology", "Consumer", etc.
  status          TEXT NOT NULL DEFAULT 'draft'           -- draft | active | closed
                  CHECK (status IN ('draft','active','closed')),
  seller_name     TEXT,
  process_type    TEXT DEFAULT 'broad_auction'            -- broad_auction | limited_process | bilateral
                  CHECK (process_type IN ('broad_auction','limited_process','bilateral')),
  bid_deadline    TIMESTAMPTZ,
  enterprise_value_hint TEXT,                             -- "€600M - €800M" — seller controls this display
  currency        TEXT DEFAULT 'EUR',
  confidentiality_text TEXT DEFAULT 'STRICTLY PRIVATE AND CONFIDENTIAL. This document is provided solely for the purpose of evaluating a potential transaction and may not be reproduced or disclosed to any third party without prior written consent.',
  ai_provider     TEXT DEFAULT 'anthropic'                -- per-deal AI provider override
                  CHECK (ai_provider IN ('anthropic','google')),
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW(),
  created_by      TEXT                                    -- Clerk user ID
);

-- ══════════════════════════════════════════════
-- DOCUMENTS
-- ══════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS documents (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  deal_id         UUID NOT NULL REFERENCES deals(id) ON DELETE CASCADE,
  name            TEXT NOT NULL,
  file_path       TEXT NOT NULL,                          -- Supabase storage path
  file_size       BIGINT,
  mime_type       TEXT DEFAULT 'application/pdf',
  category        TEXT NOT NULL DEFAULT 'general'         -- cim | financials | legal | management | data | general
                  CHECK (category IN ('cim','financials','legal','management','data','general')),
  description     TEXT,
  version         INTEGER DEFAULT 1,
  is_indexed      BOOLEAN DEFAULT FALSE,                  -- has been parsed + embedded
  page_count      INTEGER,
  uploaded_by     TEXT,                                   -- Clerk user ID
  uploaded_at     TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);

-- ══════════════════════════════════════════════
-- DOCUMENT CHUNKS + VECTORS
-- ══════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS document_chunks (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  document_id     UUID NOT NULL REFERENCES documents(id) ON DELETE CASCADE,
  deal_id         UUID NOT NULL REFERENCES deals(id) ON DELETE CASCADE,
  content         TEXT NOT NULL,                          -- Raw text chunk
  chunk_index     INTEGER NOT NULL,
  page_number     INTEGER,
  embedding       vector(1536),                           -- Anthropic / Voyage / Google vector
  token_count     INTEGER,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

-- Index for cosine similarity search
CREATE INDEX IF NOT EXISTS doc_chunks_embedding_idx ON document_chunks USING ivfflat (embedding vector_cosine_ops) WITH (lists = 100);
CREATE INDEX IF NOT EXISTS doc_chunks_deal_idx ON document_chunks (deal_id);
CREATE INDEX IF NOT EXISTS doc_chunks_document_idx ON document_chunks (document_id);

-- ══════════════════════════════════════════════
-- BUYER GROUPS
-- ══════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS buyer_groups (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  deal_id         UUID NOT NULL REFERENCES deals(id) ON DELETE CASCADE,
  firm_name       TEXT NOT NULL,                          -- "Blackstone", "Apollo"
  contact_name    TEXT,
  contact_email   TEXT NOT NULL,
  status          TEXT DEFAULT 'invited'                  -- invited | active | withdrawn | nda_pending
                  CHECK (status IN ('invited','active','withdrawn','nda_pending')),
  nda_signed      BOOLEAN DEFAULT FALSE,
  access_level    TEXT DEFAULT 'standard'                 -- standard | full
                  CHECK (access_level IN ('standard','full')),
  notes           TEXT,
  invited_at      TIMESTAMPTZ DEFAULT NOW(),
  first_accessed  TIMESTAMPTZ,
  last_accessed   TIMESTAMPTZ,
  invited_by      TEXT,
  clerk_org_id    TEXT                                    -- Clerk org if using org-level access
);

-- ══════════════════════════════════════════════
-- BUYER USERS
-- ══════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS buyer_users (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  buyer_group_id  UUID NOT NULL REFERENCES buyer_groups(id) ON DELETE CASCADE,
  deal_id         UUID NOT NULL REFERENCES deals(id) ON DELETE CASCADE,
  clerk_user_id   TEXT UNIQUE,                            -- set after first login
  email           TEXT NOT NULL,
  name            TEXT,
  role            TEXT DEFAULT 'analyst'                  -- analyst | partner | associate | advisor
                  CHECK (role IN ('analyst','partner','associate','advisor')),
  is_active       BOOLEAN DEFAULT TRUE,
  invite_token    TEXT UNIQUE DEFAULT uuid_generate_v4()::TEXT,
  invite_sent_at  TIMESTAMPTZ,
  first_login     TIMESTAMPTZ,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

-- ══════════════════════════════════════════════
-- CHAT SESSIONS
-- ══════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS chat_sessions (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  deal_id         UUID NOT NULL REFERENCES deals(id) ON DELETE CASCADE,
  buyer_group_id  UUID REFERENCES buyer_groups(id),
  clerk_user_id   TEXT,
  started_at      TIMESTAMPTZ DEFAULT NOW(),
  last_activity   TIMESTAMPTZ DEFAULT NOW(),
  message_count   INTEGER DEFAULT 0,
  ai_provider     TEXT                                    -- provider used
);

-- ══════════════════════════════════════════════
-- CHAT MESSAGES
-- ══════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS chat_messages (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  session_id      UUID NOT NULL REFERENCES chat_sessions(id) ON DELETE CASCADE,
  deal_id         UUID NOT NULL REFERENCES deals(id) ON DELETE CASCADE,
  buyer_group_id  UUID REFERENCES buyer_groups(id),
  role            TEXT NOT NULL CHECK (role IN ('user','assistant')),
  content         TEXT NOT NULL,
  citations       JSONB DEFAULT '[]',                     -- [{documentId, documentName, pageNumber, excerpt}]
  chunk_ids_used  UUID[],                                 -- retrieved chunk IDs
  confidence      TEXT CHECK (confidence IN ('high','medium','low','escalated')),
  was_escalated   BOOLEAN DEFAULT FALSE,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS chat_messages_deal_idx ON chat_messages (deal_id);
CREATE INDEX IF NOT EXISTS chat_messages_session_idx ON chat_messages (session_id);
CREATE INDEX IF NOT EXISTS chat_messages_buyer_idx ON chat_messages (buyer_group_id);

-- ══════════════════════════════════════════════
-- ESCALATIONS
-- ══════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS escalations (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  deal_id         UUID NOT NULL REFERENCES deals(id) ON DELETE CASCADE,
  buyer_group_id  UUID REFERENCES buyer_groups(id),
  chat_message_id UUID REFERENCES chat_messages(id),
  question        TEXT NOT NULL,
  context         TEXT,
  status          TEXT DEFAULT 'open'                     -- open | in_progress | answered | dismissed
                  CHECK (status IN ('open','in_progress','answered','dismissed')),
  priority        TEXT DEFAULT 'normal'                   -- low | normal | high | urgent
                  CHECK (priority IN ('low','normal','high','urgent')),
  assigned_to     TEXT,
  answer          TEXT,
  answered_at     TIMESTAMPTZ,
  answered_by     TEXT,
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);

-- ══════════════════════════════════════════════
-- AUDIT LOG
-- ══════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS audit_events (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  deal_id         UUID REFERENCES deals(id),
  buyer_group_id  UUID REFERENCES buyer_groups(id),
  clerk_user_id   TEXT,
  event_type      TEXT NOT NULL,
  resource_type   TEXT,
  resource_id     UUID,
  metadata        JSONB DEFAULT '{}',
  ip_address      TEXT,
  user_agent      TEXT,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS audit_events_deal_idx ON audit_events (deal_id, created_at DESC);
CREATE INDEX IF NOT EXISTS audit_events_buyer_idx ON audit_events (buyer_group_id, created_at DESC);
CREATE INDEX IF NOT EXISTS audit_events_type_idx ON audit_events (event_type);

-- ══════════════════════════════════════════════
-- AI PROVIDER SETTINGS
-- ══════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS ai_settings (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  deal_id         UUID REFERENCES deals(id),
  provider        TEXT NOT NULL DEFAULT 'anthropic'
                  CHECK (provider IN ('anthropic','google')),
  model_name      TEXT,
  temperature     FLOAT DEFAULT 0.1,
  max_tokens      INTEGER DEFAULT 2048,
  embedding_model TEXT,
  is_active       BOOLEAN DEFAULT TRUE,
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(deal_id)
);

-- ══════════════════════════════════════════════
-- DOCUMENT ACCESS PERMISSIONS
-- ══════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS document_access (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  document_id     UUID NOT NULL REFERENCES documents(id) ON DELETE CASCADE,
  buyer_group_id  UUID NOT NULL REFERENCES buyer_groups(id) ON DELETE CASCADE,
  granted_at      TIMESTAMPTZ DEFAULT NOW(),
  granted_by      TEXT,
  UNIQUE(document_id, buyer_group_id)
);

-- ══════════════════════════════════════════════
-- VECTOR MATCHING FUNCTION
-- ══════════════════════════════════════════════
CREATE OR REPLACE FUNCTION match_document_chunks(
  p_deal_id UUID,
  p_query_embedding vector(1536),
  p_match_threshold FLOAT,
  p_match_count INT
)
RETURNS TABLE (
  id UUID,
  document_id UUID,
  document_name TEXT,
  content TEXT,
  page_number INT,
  similarity FLOAT
)
LANGUAGE plpgsql
AS $$
BEGIN
  RETURN QUERY
  SELECT
    dc.id,
    dc.document_id,
    d.name AS document_name,
    dc.content,
    dc.page_number,
    1 - (dc.embedding <=> p_query_embedding) AS similarity
  FROM document_chunks dc
  JOIN documents d ON d.id = dc.document_id
  WHERE dc.deal_id = p_deal_id
    AND 1 - (dc.embedding <=> p_query_embedding) > p_match_threshold
  ORDER BY similarity DESC
  LIMIT p_match_count;
END;
$$;

-- Enable Row Level Security
ALTER TABLE deals ENABLE ROW LEVEL SECURITY;
ALTER TABLE documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE document_chunks ENABLE ROW LEVEL SECURITY;
ALTER TABLE buyer_groups ENABLE ROW LEVEL SECURITY;
ALTER TABLE buyer_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE chat_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE chat_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE escalations ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_events ENABLE ROW LEVEL SECURITY;
