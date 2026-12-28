import { Layout } from "@/components/Layout";
import { NodeGraph } from "@/components/NodeGraph";
import { TerminalLabel } from "@/components/TerminalLabel";

const labelCls = "font-mono text-[11px] uppercase tracking-[0.18em] text-foreground/60";

const Contact = () => {
  return (
    <Layout>
      <section className="relative border-b hairline overflow-hidden">
        <NodeGraph opacity={0.18} seed={31} />
        <div className="absolute inset-0 radial-glow" />
        <div className="container relative py-20 lg:py-28">
          <TerminalLabel>contact</TerminalLabel>
          <h1 className="mt-6 font-display font-bold text-5xl lg:text-7xl">
            Let's <span className="text-gradient">talk.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg text-foreground/62 font-light leading-relaxed">
            Available for AI/LLM development, MCP servers, voice AI, custom CRM platforms, and full-stack builds for SaaS, B2B, and professional-services businesses, including financial services. Also open to senior engineering and technical leadership roles.
          </p>
        </div>
      </section>

      <section className="container py-12 lg:py-14">
        <div className="grid gap-12 md:grid-cols-2 lg:gap-16">
          {/* Direct */}
          <div>
            <p className={labelCls}>Direct</p>
            <ul className="mt-6 space-y-4">
              <li className="flex flex-wrap justify-between gap-x-4 gap-y-1 border-b hairline pb-3">
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-foreground/45">Email</span>
                <a href="mailto:thomasgeigernc@gmail.com" className="text-foreground hover:text-accent transition-colors">thomasgeigernc@gmail.com</a>
              </li>
              <li className="flex flex-wrap justify-between gap-x-4 gap-y-1 border-b hairline pb-3">
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-foreground/45">Location</span>
                <span className="text-foreground">Raleigh, NC</span>
              </li>
            </ul>
          </div>

          {/* Elsewhere */}
          <div>
            <p className={labelCls}>Elsewhere</p>
            <ul className="mt-6 space-y-4">
              <li className="flex flex-wrap justify-between gap-x-4 gap-y-1 border-b hairline pb-3">
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-foreground/45">LinkedIn</span>
                <a href="https://www.linkedin.com/in/tomgeigernc" target="_blank" rel="noreferrer" className="text-foreground hover:text-accent transition-colors">linkedin.com/in/tomgeigernc</a>
              </li>
              <li className="flex flex-wrap justify-between gap-x-4 gap-y-1 border-b hairline pb-3">
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-foreground/45">GitHub</span>
                <a href="https://github.com/TomGeiger" target="_blank" rel="noreferrer" className="text-foreground hover:text-accent transition-colors">github.com/TomGeiger</a>
              </li>
            </ul>
          </div>
        </div>
        <p className="mt-12 font-mono text-[11px] uppercase tracking-[0.18em] text-foreground/45">
          // typical response time: within one business day
        </p>
      </section>

      {/* Closing visual */}
      <section className="relative h-48 border-t hairline overflow-hidden">
        <NodeGraph opacity={0.22} seed={77} nodeCount={32} />
      </section>
    </Layout>
  );
};

export default Contact;
