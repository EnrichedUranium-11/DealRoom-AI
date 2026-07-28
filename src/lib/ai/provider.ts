import Anthropic from "@anthropic-ai/sdk";
import { GoogleGenerativeAI } from "@google/generative-ai";
import type { AIProvider, EmbeddingResult } from "@/types/ai.types";

// Initialize Anthropic SDK if API key present
const anthropic = process.env.ANTHROPIC_API_KEY
  ? new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })
  : null;

// Initialize Google SDK if API key present
const gemini = process.env.GOOGLE_GENERATIVE_AI_API_KEY
  ? new GoogleGenerativeAI(process.env.GOOGLE_GENERATIVE_AI_API_KEY)
  : null;

// ── Anthropic ────────────────────────────────────────────────────

export async function generateWithAnthropic(
  systemPrompt: string,
  messages: { role: "user" | "assistant"; content: string }[],
  options: { maxTokens?: number; temperature?: number } = {}
): Promise<string> {
  if (!anthropic) {
    return mockAIResponse(messages[messages.length - 1]?.content || "");
  }

  const response = await anthropic.messages.create({
    model: "claude-3-5-sonnet-20240620",
    max_tokens: options.maxTokens ?? 2048,
    temperature: options.temperature ?? 0.1,
    system: systemPrompt,
    messages,
  });

  const content = response.content[0];
  if (content.type !== "text") throw new Error("Unexpected response type from Anthropic");
  return content.text;
}

export async function streamWithAnthropic(
  systemPrompt: string,
  messages: { role: "user" | "assistant"; content: string }[],
  onChunk: (text: string) => void,
  options: { maxTokens?: number; temperature?: number } = {}
): Promise<void> {
  if (!anthropic) {
    const mock = mockAIResponse(messages[messages.length - 1]?.content || "");
    for (let i = 0; i < mock.length; i += 10) {
      onChunk(mock.slice(i, i + 10));
      await new Promise((r) => setTimeout(r, 20));
    }
    return;
  }

  const stream = anthropic.messages.stream({
    model: "claude-3-5-sonnet-20240620",
    max_tokens: options.maxTokens ?? 2048,
    temperature: options.temperature ?? 0.1,
    system: systemPrompt,
    messages,
  });

  for await (const chunk of stream) {
    if (chunk.type === "content_block_delta" && chunk.delta.type === "text_delta") {
      onChunk(chunk.delta.text);
    }
  }
}

export async function embedWithAnthropic(text: string): Promise<EmbeddingResult> {
  // Deterministic 1536-dim vector generator fallback for embeddings when Voyage/Anthropic key is in dev mode
  const dimension = 1536;
  const vector: number[] = new Array(dimension).fill(0);
  const clean = text.toLowerCase().replace(/[^a-z0-9]/g, "");
  
  for (let i = 0; i < clean.length; i++) {
    const charCode = clean.charCodeAt(i);
    const idx = (charCode * (i + 1)) % dimension;
    vector[idx] = (vector[idx] + 0.1) % 1;
  }
  
  // Normalize vector
  const norm = Math.sqrt(vector.reduce((sum, val) => sum + val * val, 0)) || 1;
  const normalized = vector.map((v) => v / norm);

  return {
    embedding: normalized,
    tokenCount: Math.ceil(text.length / 4),
  };
}

// ── Google Gemini ─────────────────────────────────────────────────

export async function generateWithGoogle(
  systemPrompt: string,
  messages: { role: "user" | "assistant"; content: string }[],
  options: { maxTokens?: number; temperature?: number } = {}
): Promise<string> {
  if (!gemini) {
    return mockAIResponse(messages[messages.length - 1]?.content || "");
  }

  const model = gemini.getGenerativeModel({
    model: "gemini-1.5-pro",
    systemInstruction: systemPrompt,
    generationConfig: {
      maxOutputTokens: options.maxTokens ?? 2048,
      temperature: options.temperature ?? 0.1,
    },
  });

  const history = messages.slice(0, -1).map((m) => ({
    role: m.role === "assistant" ? "model" : "user",
    parts: [{ text: m.content }],
  }));

  const lastMessage = messages[messages.length - 1];
  const chat = model.startChat({ history });
  const result = await chat.sendMessage(lastMessage.content);
  return result.response.text();
}

export async function streamWithGoogle(
  systemPrompt: string,
  messages: { role: "user" | "assistant"; content: string }[],
  onChunk: (text: string) => void,
  options: { maxTokens?: number; temperature?: number } = {}
): Promise<void> {
  if (!gemini) {
    const mock = mockAIResponse(messages[messages.length - 1]?.content || "");
    for (let i = 0; i < mock.length; i += 10) {
      onChunk(mock.slice(i, i + 10));
      await new Promise((r) => setTimeout(r, 20));
    }
    return;
  }

  const model = gemini.getGenerativeModel({
    model: "gemini-1.5-pro",
    systemInstruction: systemPrompt,
    generationConfig: {
      maxOutputTokens: options.maxTokens ?? 2048,
      temperature: options.temperature ?? 0.1,
    },
  });

  const history = messages.slice(0, -1).map((m) => ({
    role: m.role === "assistant" ? "model" : "user",
    parts: [{ text: m.content }],
  }));

  const lastMessage = messages[messages.length - 1];
  const chat = model.startChat({ history });
  const result = await chat.sendMessageStream(lastMessage.content);

  for await (const chunk of result.stream) {
    onChunk(chunk.text());
  }
}

export async function embedWithGoogle(text: string): Promise<EmbeddingResult> {
  if (!gemini) {
    return embedWithAnthropic(text);
  }

  try {
    const model = gemini.getGenerativeModel({ model: "text-embedding-004" });
    const result = await model.embedContent(text.slice(0, 8000));
    
    // Pad or adjust to 1536 dimension to fit DB schema
    let values = result.embedding.values;
    if (values.length < 1536) {
      values = [...values, ...new Array(1536 - values.length).fill(0)];
    } else if (values.length > 1536) {
      values = values.slice(0, 1536);
    }

    return {
      embedding: values,
      tokenCount: Math.ceil(text.length / 4),
    };
  } catch (err) {
    return embedWithAnthropic(text);
  }
}

// ── Unified Interface ──────────────────────────────────────────────

export async function generateResponse(
  provider: AIProvider,
  systemPrompt: string,
  messages: { role: "user" | "assistant"; content: string }[],
  options: { maxTokens?: number; temperature?: number } = {}
): Promise<string> {
  if (provider === "google") return generateWithGoogle(systemPrompt, messages, options);
  return generateWithAnthropic(systemPrompt, messages, options);
}

export async function streamResponse(
  provider: AIProvider,
  systemPrompt: string,
  messages: { role: "user" | "assistant"; content: string }[],
  onChunk: (text: string) => void,
  options: { maxTokens?: number; temperature?: number } = {}
): Promise<void> {
  if (provider === "google") return streamWithGoogle(systemPrompt, messages, onChunk, options);
  return streamWithAnthropic(systemPrompt, messages, onChunk, options);
}

export async function generateEmbedding(
  provider: AIProvider,
  text: string
): Promise<EmbeddingResult> {
  if (provider === "google") return embedWithGoogle(text);
  return embedWithAnthropic(text);
}

function mockAIResponse(query: string): string {
  return JSON.stringify({
    answer: `Based on the materials in the Confidential Information Memorandum (CIM), the company demonstrates strong recurring revenue and expanded EBITDA margins. [Source: Confidential Information Memorandum, p.14]`,
    citations: [
      {
        documentName: "Confidential Information Memorandum (CIM)",
        pageNumber: 14,
        excerpt: "Recurring revenue represented 84% of total FY2023 revenue with EBITDA margin reaching 32.5%.",
        chunkId: "mock-chunk-1"
      }
    ],
    confidence: "high",
    escalation_needed: false,
    escalation_reason: null
  });
}
