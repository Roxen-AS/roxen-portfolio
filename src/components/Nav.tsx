const LINKS = [
  { id: "man", label: "THE MAN" },
  { id: "ledger", label: "THE LEDGER" },
  { id: "arsenal", label: "THE ARSENAL" },
  { id: "work", label: "THE WORK" },
  { id: "markers", label: "THE MARKERS" },
  { id: "table", label: "THE TABLE" },
];

export default function Nav() {
  function scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <nav>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 overflow-x-auto px-4 py-3 sm:px-6">
        <button
          onClick={() => scrollTo("dossier")}
          className="font-chapter shrink-0 text-sm tracking-[0.2em] text-[var(--ink)]"
        >
          AKASH SARANGI
        </button>
        <div className="flex shrink-0 gap-4 font-chapter text-[10px] tracking-[0.2em] sm:gap-6">
          {LINKS.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollTo(link.id)}
              className="whitespace-nowrap text-[var(--ink-dim)] transition-colors hover:text-[var(--gold-bright)]"
            >
              {link.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
