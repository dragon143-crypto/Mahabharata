import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="relative mt-32 border-t border-border/50">
      <div className="pointer-events-none absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-full border border-gold/40">
                <span className="font-display text-xl text-gold">ॐ</span>
              </span>
              <div className="font-display text-2xl">
                Mahā<span className="text-gold">bhārata</span> Universe
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
              An interactive, AI-powered journey through the world's longest epic — its
              characters, philosophy, battles, and the eternal wisdom of the Bhagavad Gita.
            </p>
          </div>

          <div>
            <h4 className="font-display text-lg text-foreground">Explore</h4>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li><Link to="/characters" className="hover:text-gold">Characters</Link></li>
              <li><Link to="/timeline" className="hover:text-gold">Timeline</Link></li>
              <li><Link to="/battles" className="hover:text-gold">Battles</Link></li>
              <li><Link to="/kingdoms" className="hover:text-gold">Kingdoms</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg text-foreground">Experience</h4>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li><Link to="/chat" className="hover:text-gold">Ask Krishna</Link></li>
              <li><Link to="/teachings" className="hover:text-gold">Gita Teachings</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border/40 pt-8 text-xs text-muted-foreground md:flex-row">
          <p>© {new Date().getFullYear()} Mahabharata Universe · A cinematic interactive epic.</p>
          <p className="font-display italic text-muted-foreground/80">
            "Yatra yogeshvarah krishnah, yatra partho dhanurdharah..."
          </p>
        </div>
      </div>
    </footer>
  );
}
