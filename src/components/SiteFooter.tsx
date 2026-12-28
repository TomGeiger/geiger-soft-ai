export const SiteFooter = () => {
  return (
    <footer className="bg-surface border-t hairline mt-32">
      <div className="container py-12 grid gap-8 md:grid-cols-2 items-start">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-foreground/60">
            Thomas Geiger · 30+ Years Full-Stack
          </p>
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs">
            <a href="https://www.linkedin.com/in/tomgeigernc" target="_blank" rel="noreferrer" className="text-foreground/45 hover:text-accent">LinkedIn</a>
            <a href="https://github.com/TomGeiger" target="_blank" rel="noreferrer" className="text-foreground/45 hover:text-accent">GitHub</a>
            <a href="mailto:thomasgeigernc@gmail.com" className="text-foreground/45 hover:text-accent">Email</a>
          </div>
        </div>
        <div className="md:text-right font-mono text-xs text-foreground/45">
          <a href="https://geiger-soft-ai.vercel.app/" className="text-foreground/60 hover:text-accent">
            geiger-soft-ai.vercel.app
          </a>
          <p className="mt-2">© 2026 Thomas Geiger</p>
        </div>
      </div>
    </footer>
  );
};
