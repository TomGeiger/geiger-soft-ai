export interface Project {
  id: string;
  num: string;
  name: string;
  status: string;
  short: string;
  stack: string[];
}

export const projects: Project[] = [
  {
    id: "trusted-future",
    num: "01",
    name: "Horizon Capital Platform",
    status: "Live · in daily production use",
    short:
      "The Horizon Capital platform behind patriciageiger.com, built for a Trusted Future / Horizon Capital practice within Experior Financial Group serving a 500+ agent organization. ~40K LOC, 230 TypeScript modules, 23 Postgres migrations, 220+ commits over 16 months.",
    stack: ["React 18", "TypeScript", "Vite", "Vercel Postgres", "Upstash Redis"],
  },
  {
    id: "clearcount",
    num: "02",
    name: "ClearCount",
    status: "Built SaaS product · in beta",
    short:
      "Four-module financial clarity SaaS for insurance agents, CPAs, and consumers — commission tracking, household finance, CPA portal, and consumer onboarding. Local-first, ~12K+ LOC, 280 TypeScript/TSX modules.",
    stack: ["React", "TypeScript", "shadcn/ui", "Vitest", "GitHub + Vercel"],
  },
  {
    id: "call-screener",
    num: "03",
    name: "Personal Call Screener (Vapi)",
    status: "Active personal R&D · working v1 build",
    short:
      "AI phone screener built as personal R&D. Vapi voice assistants answer real inbound calls, and a secret-verified Vercel webhook routes each call by caller ID and lane, greets VIP callers by name, and applies screening and Busy-mode urgent rules. Not a sold commercial deployment.",
    stack: ["Vapi", "Twilio", "Vercel Serverless", "Node.js", "Supabase", "Postgres"],
  },
  {
    id: "iul-pro-analyzer",
    num: "04",
    name: "IUL Pro Analyzer",
    status: "Independent R&D / demo",
    short:
      "AI-powered MCP server with 25+ tools for Indexed Universal Life policy analysis, comparisons, and client consultation. Built on the Anthropic Claude API and Model Context Protocol.",
    stack: ["TypeScript", "Anthropic MCP", "Claude API", "Node.js"],
  },
  {
    id: "voice-coach",
    num: "05",
    name: "TTF Fast Start Voice Coach",
    status: "Working proof-of-concept / demo",
    short:
      "AI voice agent that answers onboarding questions for new insurance agents over the phone. Custom RAG pipeline (markdown-aware chunking, TF-IDF retrieval) over 11 source documents, exposed to the LLM via SignalWire SWAIG. A working proof-of-concept / demo, not sold to Trusted Future. Demoed live at Mastermind Friday; Phase 2 roadmap includes CRM integration and pgvector.",
    stack: ["TypeScript", "Node.js", "SignalWire AgentBase SDK", "Rime TTS"],
  },
];
