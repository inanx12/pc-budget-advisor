export default function Hero() {
  return (
    <section className="relative max-w-7xl mx-auto px-12 pt-20 pb-16">
      {/* Sıcak radial glow arka planda */}
      <div
        aria-hidden
        className="absolute -top-52 -right-72 w-[900px] h-[900px] pointer-events-none -z-10"
        style={{
          background:
            "radial-gradient(circle, rgb(217 95 53 / 0.08) 0%, transparent 60%)",
        }}
      />

      <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-accent-soft text-accent rounded-full text-sm font-medium mb-10">
        <span className="w-1.5 h-1.5 bg-accent rounded-full" />
        rev. 1.0 — bütçene göre akıllı öneri
      </div>

      <h1 className="font-serif text-[clamp(64px,10vw,128px)] leading-[0.95] tracking-tight text-text max-w-[1000px]">
        Parçalarını
        <br />
        <span className="italic text-accent">doğru</span> seç.
      </h1>

      {/* Dekoratif önizleme kartı */}
      <div className="hidden lg:block absolute top-36 right-12 w-60 rotate-[4deg] pointer-events-none">
        <div className="bg-card border border-border rounded-2xl p-[18px] font-mono text-xs shadow-[var(--shadow-lifted)]">
          <div className="text-[10px] uppercase tracking-wider text-accent font-medium mb-2.5">
            örnek öneri
          </div>
          {[
            ["cpu", "iyi tier"],
            ["gpu", "üst tier"],
            ["ram", "orta tier"],
            ["ssd", "orta tier"],
            ["psu", "iyi tier"],
          ].map(([key, val], i) => (
            <div
              key={key}
              className={`flex justify-between py-1.5 text-text-muted ${
                i > 0 ? "border-t border-border" : ""
              }`}
            >
              <span>{key}</span>
              <strong className="text-text font-medium">{val}</strong>
            </div>
          ))}
        </div>
      </div>

      <p className="max-w-2xl text-lg leading-relaxed text-text-muted mt-10">
        Bütçeni söyle, ne için kullandığını seç — sana{" "}
        <strong className="text-text font-medium">sıfırdan bir build</strong> ya
        da mevcut sistemin için{" "}
        <strong className="text-text font-medium">
          hangi parçayı yükseltmen gerektiğini
        </strong>{" "}
        öncelik sırasıyla söyleyeyim. Model önerisi yok, tier önerisi var —
        fiyat kayması seni yanıltmaz.
      </p>
    </section>
  );
}