import { Layout } from "@/components/Layout";
import { NodeGraph } from "@/components/NodeGraph";
import { TerminalLabel } from "@/components/TerminalLabel";
import { CtaButton } from "@/components/CtaButton";

interface ProjectDetail {
  id: string;
  num: string;
  name: string;
  status: string;
  overview: string;
  bullets: string[];
  stack: { label: string; items: string }[];
  outcome: string;
  roadmap?: string;
}

const details: ProjectDetail[] = [
  {
    id: "trusted-future",
    num: "01",
    name: "Horizon Capital Platform",
    status: "Live · in daily production use",
    overview:
      "In-house technologist for an Experior Financial Group practice serving an organization of 500+ insurance agents in the Indexed Universal Life space. The Horizon Capital platform (patriciageiger.com) is the flagship engineering deliverable — ~40K LOC, 230 TypeScript/TSX modules, 23 Postgres migrations, 220+ commits over 16 months.",
    bullets: [
      "Horizon Capital platform: Guardian Edge premium tier (11 smart agent-facing components), magic-link auth agent portal, UTM attribution on lead CRM, event RSVP and survey engine.",
      "Serverless consolidation: reduced 30+ legacy endpoints to 12 Vercel Serverless functions backed by Vercel Postgres and Upstash Redis — $0 infrastructure cost at current scale.",
      "Maintains patriciageiger.com — originated from a Lovable.dev scaffold, evolved to a production React/Vite/TypeScript codebase with CI/CD via GitHub + Vercel.",
      "Produces IUL education content and interactive financial tools — compound interest calculators, 401(k) vs IUL comparisons, long-form blog content.",
      "Designs and delivers Friday Night Mastermind curricula, blending business systems thinking with financial education.",
      "Develops agent-facing software including the Agent Blueprint 2026 planning app — a React + Alpine.js wizard with localStorage persistence, pipeline math, and full design-system branding.",
      "Designed the Trusted Future visual identity (Deep Navy / Warm Gold / Cream) and applies it across web, print, and presentation materials.",
    ],
    stack: [
      { label: "Frontend", items: "React 18 · TypeScript · Vite · Tailwind · shadcn/ui" },
      { label: "Backend", items: "Vercel Serverless · Vercel Postgres · Upstash Redis · jose JWT" },
      { label: "Tooling", items: "Vitest · GitHub · Vercel · Namecheap DNS" },
    ],
    outcome: "Three years and counting. ~40K LOC, 230 TypeScript/TSX modules, 220+ commits. Active across web platform, content, software, and brand.",
  },
  {
    id: "clearcount",
    num: "02",
    name: "ClearCount",
    status: "Built SaaS product · in beta",
    overview:
      "A four-module financial clarity SaaS platform built for insurance agents, CPAs, and individual consumers. Local-first architecture keeps data on the user's machine until they explicitly export — ~12K+ LOC across 280 TypeScript/TSX modules.",
    bullets: [
      "Four distinct product modules: household finance with settlement engine, insurance agent commission tracker (1099/vesting/chargebacks), CPA portal with three permission levels, and consumer onboarding.",
      "Learning engine for merchant-to-category rules — improves automatic transaction categorization over time without manual re-tagging.",
      "Account-aware storage keys and custom event bus — modules share state without coupling.",
      "Module unlock-code gating for staged rollout and beta access control.",
      "Smart CSV import powered by PapaParse + Zod validation; automatic transaction categorization on import.",
      "38 Vitest + RTL test files covering core modules.",
      "Full PRD, Terms of Service, Privacy Policy, and Beta NDA in place.",
    ],
    stack: [
      { label: "Frontend", items: "React · TypeScript · Tailwind · shadcn/ui (52 components) · Recharts" },
      { label: "Data", items: "localStorage · PapaParse · date-fns · Zod" },
      { label: "Testing & Deploy", items: "Vitest · RTL · GitHub + Vercel" },
    ],
    outcome:
      "Currently in private beta with insurance agents and a small consumer cohort. ~12K+ LOC, 280 TypeScript/TSX modules, 38 test files. Beta feedback is shaping the v1 release roadmap.",
  },
  {
    id: "call-screener",
    num: "03",
    name: "Personal Call Screener (Vapi)",
    status: "Active personal R&D · working v1 build",
    overview:
      "An AI phone screener and active personal R&D / working v1 build — not a sold commercial deployment. Vapi voice assistants answer real inbound calls on one number, and a secret-verified Vercel webhook (api/vapi-webhook.js) routes each call by caller ID and lane.",
    bullets: [
      "Vapi voice assistants answer real inbound calls on one number.",
      "Secret-verified Vercel webhook (api/vapi-webhook.js) routes calls by caller ID and lane.",
      "Greets VIP callers by name and applies screening and Busy-mode urgent rules.",
      "Tool calls for client/job lookup and Postgres full-text-search knowledge-base search.",
      "Saves transcripts and Vapi summaries to a Supabase/Postgres call log with a summary-first web inbox.",
      "Demo lanes cover trades, psychiatry front-desk, and law/insurance offices.",
      "Includes a Twilio scheduling-link text-back endpoint.",
    ],
    stack: [
      { label: "Voice", items: "Vapi · Twilio" },
      { label: "Backend", items: "Vercel serverless webhook · Node.js" },
      { label: "Data", items: "Supabase · Postgres (full-text search)" },
    ],
    outcome: "Working v1 build used for personal R&D and demos. Not a sold commercial deployment.",
  },
  {
    id: "iul-pro-analyzer",
    num: "04",
    name: "IUL Pro Analyzer",
    status: "Independent R&D / demo",
    overview:
      "An AI-powered MCP server purpose-built for Indexed Universal Life policy analysis, comparison, and client consultation. Twenty-five-plus tools spanning policy projections, side-by-side comparisons, consultation flows, and automated presentation generation.",
    bullets: [
      "Loads carrier illustrations and policy data into structured, queryable form.",
      "Runs side-by-side comparisons across multiple policy designs.",
      "Produces client-ready presentation materials from raw illustration data.",
      "Exposes 25+ specialized tools through the Model Context Protocol so any MCP-compatible client (including Claude Desktop) can drive analysis through natural-language conversation.",
    ],
    stack: [
      { label: "AI", items: "Anthropic Claude API · Model Context Protocol" },
      { label: "Backend", items: "TypeScript · Node.js" },
      { label: "Domain", items: "Indexed Universal Life policy mechanics" },
    ],
    outcome:
      "Independent R&D / demo, exercised in beta testing inside Patricia Geiger's practice. Not sold to Trusted Future.",
  },
  {
    id: "voice-coach",
    num: "05",
    name: "TTF Fast Start Voice Coach",
    status: "Working proof-of-concept / demo",
    overview:
      "An AI voice agent that answers onboarding questions for new insurance agents over the phone. Designed for Team Trusted Future, a Trusted Future / Horizon Capital practice within the Experior Financial Group, to scale Fast Start program coaching without requiring 1:1 trainer time.",
    bullets: [
      "Answers natural-language phone questions about the 90-day Fast Start program — training schedule, Top 25 prospecting system, Required-2 Protocol, invite scripts, product basics, and promotion ladder — by retrieving from 11 markdown source documents.",
      "Implements a custom RAG pipeline: chunks docs by markdown headings (## / ###), builds an in-memory TF-IDF index with stopword filtering, and ranks results with squared IDF weighting to surface the most relevant chunk per query.",
      "Defines a search_documents SWAIG tool the LLM calls during conversation; results are summarized in the agent's voice rather than read verbatim.",
      "Configured a warm, concise voice persona with domain-specific speech hints (Experior, IUL, BTO, SFA, etc.) to improve transcription accuracy on industry jargon.",
      "Auto-detects the local ngrok tunnel on startup and prints the authenticated SWML webhook URL for the SignalWire dashboard.",
      "Captures every call as a JSON transcript with an LLM-generated post-call summary covering topics discussed and unanswered questions.",
      "Enforces conversational boundaries — redirects commission, compliance, and client-specific questions to human trainers instead of fabricating answers.",
    ],
    stack: [
      { label: "Voice infrastructure", items: "SignalWire AgentBase SDK · SWAIG · Rime TTS" },
      { label: "Backend", items: "TypeScript · Node.js · ngrok" },
      { label: "Retrieval", items: "Custom TF-IDF over markdown source docs" },
    ],
    outcome:
      "A working proof-of-concept / demo, not sold to Trusted Future. It proves phone → AI persona → knowledge retrieval → on-brand response. Demoed live at a Friday Mastermind session and received positive reception from agents.",
    roadmap:
      "CRM integration · caller-ID stage lookup · SMS document delivery · pgvector for vector retrieval · multi-tenant routing.",
  },
];

const Work = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative border-b hairline overflow-hidden">
        <NodeGraph opacity={0.18} seed={11} />
        <div className="container relative py-20 lg:py-28">
          <TerminalLabel>work</TerminalLabel>
          <h1 className="mt-6 font-display font-bold text-4xl lg:text-6xl max-w-4xl leading-[1.05]">
            Current builds. <span className="text-foreground/62">Labeled by where each one stands.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-foreground/62 text-lg font-light">
            Five builds spanning a live agent platform, SaaS, AI phone screening, an MCP server, and a voice AI proof-of-concept. Stages range from daily production use to beta, R&D, and demo.
          </p>
        </div>
      </section>

      {/* Sticky anchor nav */}
      <nav className="sticky top-16 z-40 bg-background/85 backdrop-blur border-b hairline">
        <div className="container flex gap-x-8 gap-y-2 overflow-x-auto py-4 font-mono text-xs uppercase tracking-[0.16em] text-foreground/45">
          {details.map((d) => (
            <a
              key={d.id}
              href={`#${d.id}`}
              onClick={(e) => {
                e.preventDefault();
                const el = document.getElementById(d.id);
                if (!el) return;
                el.scrollIntoView({ behavior: "smooth", block: "start" });
                history.replaceState(null, "", `#${d.id}`);
              }}
              className="whitespace-nowrap hover:text-accent transition-colors"
            >
              {d.num} / {d.name.split(" ").slice(0, 3).join(" ")}
            </a>
          ))}
        </div>
      </nav>

      {/* Project sections */}
      <div className="container">
        {details.map((d, idx) => (
          <section
            key={d.id}
            id={d.id}
            className={`scroll-mt-32 py-20 lg:py-28 ${idx > 0 ? "border-t hairline" : ""}`}
          >
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-3">
                <div className="font-mono text-5xl lg:text-6xl text-accent">{d.num}</div>
                <span className="mt-6 inline-block font-mono text-[10px] uppercase tracking-[0.16em] text-accent border hairline-strong px-2.5 py-1 rounded-sm">
                  {d.status}
                </span>
              </div>
              <div className="lg:col-span-9">
                <h2 className="font-display font-bold text-3xl lg:text-5xl leading-[1.05]">{d.name}</h2>
                <p className="mt-8 text-foreground/80 text-lg leading-relaxed font-light">{d.overview}</p>

                <div className="mt-12">
                  <TerminalLabel>what-it-does</TerminalLabel>
                  <ul className="mt-6 space-y-4">
                    {d.bullets.map((b, i) => (
                      <li key={i} className="flex gap-4 text-foreground/62 leading-relaxed">
                        <span className="mt-2 h-px w-4 shrink-0 bg-accent/60" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-12">
                  <TerminalLabel>stack</TerminalLabel>
                  <div className="mt-6 border hairline divide-y divide-accent/10">
                    {d.stack.map((s) => (
                      <div key={s.label} className="grid grid-cols-1 md:grid-cols-3 gap-2 p-5">
                        <div className="font-mono text-xs uppercase tracking-[0.18em] text-accent">{s.label}</div>
                        <div className="md:col-span-2 text-foreground/62">{s.items}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-12 grid gap-10 md:grid-cols-2">
                  <div>
                    <TerminalLabel>outcome</TerminalLabel>
                    <p className="mt-4 text-foreground/62 leading-relaxed">{d.outcome}</p>
                  </div>
                  {d.roadmap && (
                    <div>
                      <TerminalLabel>phase-2-roadmap</TerminalLabel>
                      <p className="mt-4 text-foreground/62 leading-relaxed">{d.roadmap}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>

      <section className="container pb-8">
        <div className="border hairline p-10 lg:p-14 bg-surface flex flex-col lg:flex-row gap-8 items-start lg:items-center justify-between">
          <div>
            <TerminalLabel>next-steps</TerminalLabel>
            <h2 className="mt-4 font-display font-semibold text-2xl lg:text-3xl">Want to build something like this?</h2>
          </div>
          <CtaButton to="/contact">Start a Conversation</CtaButton>
        </div>
      </section>
    </Layout>
  );
};

export default Work;
