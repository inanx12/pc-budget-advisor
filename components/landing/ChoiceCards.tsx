type Choice = {
  num: string;
  badge: string;
  title: string;
  italicWord: string;
  rest: string;
  description: string;
  cta: string;
  href: string;
};

const choices: Choice[] = [
  {
    num: "01 /",
    badge: "yeni sistem",
    title: "Sıfırdan",
    italicWord: "sistem",
    rest: "kur",
    description:
      "Bütçeni gir, kullanım amacını seç. Her parça için bütçene uygun tier'ı öneririm, toplam maliyeti gösteririm.",
    cta: "başla",
    href: "/build",
  },
  {
    num: "02 /",
    badge: "mevcut sistem",
    title: "Mevcut sistemi",
    italicWord: "yükselt",
    rest: "",
    description:
      "Elindeki parçaların tier'ını seç. En acil yükseltme hangisi, nelere dokunmaya gerek yok — öncelik sırasıyla gör.",
    cta: "parçalarımı gir",
    href: "/upgrade",
  },
];

export default function ChoiceCards() {
  return (
    <section className="max-w-7xl mx-auto px-12 pb-20 grid md:grid-cols-2 gap-6">
      {choices.map((c) => (
        <a
          key={c.num}
          href={c.href}
          className="group relative bg-card border border-border rounded-[20px] p-9 pt-11 cursor-pointer transition-all duration-300 hover:bg-card-hover hover:border-border-strong hover:-translate-y-0.5 hover:shadow-[var(--shadow-lifted)]"
        >
          <span className="inline-flex items-center gap-2 px-2.5 py-1.5 bg-bg border border-border rounded-md mb-7 font-mono text-[11px] uppercase tracking-wider text-text-muted">
            <span className="text-accent font-medium">{c.num}</span>
            {c.badge}
          </span>

          <h2 className="font-serif text-[44px] leading-[1.02] tracking-tight text-text mb-5">
            {c.title} <span className="italic text-accent">{c.italicWord}</span>{" "}
            {c.rest}
          </h2>

          <p className="text-base leading-relaxed text-text-muted max-w-[400px] mb-9">
            {c.description}
          </p>

          <span className="inline-flex items-center gap-2.5 px-[18px] py-3 bg-bg-tint rounded-[10px] text-sm font-medium text-text transition-all group-hover:bg-accent group-hover:text-card">
            {c.cta}
            <span className="w-[18px] h-[18px] bg-text text-card rounded-md inline-flex items-center justify-center text-xs transition-all group-hover:bg-card group-hover:text-accent group-hover:translate-x-1">
              →
            </span>
          </span>
        </a>
      ))}
    </section>
  );
}