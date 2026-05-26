const steps = [
  {
    n: "— 01",
    title: "bütçe & kullanım",
    desc: "TL bütçeni gir, oyun / video / genel kullanım arasından seç.",
  },
  {
    n: "— 02",
    title: "kural motoru",
    desc: "Bütçeni ağırlıklara göre böler, tier eşleştirmesi yapar.",
  },
  {
    n: "— 03",
    title: "öneri + uyarı",
    desc: "Tier listesi, uyumsuzluk uyarıları, Akakçe arama linkleri.",
  },
];

export default function ProcessSection() {
  return (
    <section className="max-w-7xl mx-auto px-12 py-18 border-t border-border">
      <div className="flex flex-wrap items-baseline justify-between gap-4 mb-12">
        <h2 className="font-serif text-4xl leading-none tracking-tight">
          Nasıl <span className="italic text-accent">çalışır</span>?
        </h2>
        <p className="text-sm text-text-muted max-w-sm">
          Üç basit adım. Kural motoru tarayıcında çalışır, hiçbir veri dışarı
          çıkmaz.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-5">
        {steps.map((s) => (
          <div
            key={s.n}
            className="p-6 bg-card border border-border rounded-2xl"
          >
            <div className="font-mono text-xs text-accent font-medium mb-4">
              {s.n}
            </div>
            <h3 className="font-serif text-[22px] leading-tight tracking-tight mb-2">
              {s.title}
            </h3>
            <p className="text-sm text-text-muted leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}