// data/compatibility.js
// Basit uyarı sistemi. Benchmark, yüzde, darboğaz hesabı YOK.
// Sadece bariz tier mismatch ve uyumsuzlukları flagliyoruz.
//
// FELSEFE: kullanıcıyı bloklamaz, uyarır. Yanıltıcı sayı vermez.

/**
 * İki komponent tier'ı arasında ciddi fark varsa uyarı döner.
 * Eşik: 2+ tier fark. Örn score 4 GPU + score 1 CPU → uyarı.
 *
 * @param {number} scoreA - ilk komponent skoru (1-5)
 * @param {number} scoreB - ikinci komponent skoru (1-5)
 * @param {string} labelStronger - güçlü olan taraf için etiket (örn "GPU")
 * @param {string} labelWeaker - zayıf olan taraf için etiket (örn "CPU")
 * @returns {string|null}
 */
export function checkTierMismatch(scoreA, scoreB, labelA, labelB) {
  const diff = Math.abs(scoreA - scoreB);
  if (diff < 2) return null;

  const [stronger, weaker] = scoreA > scoreB ? [labelA, labelB] : [labelB, labelA];
  return `${stronger} seçtiğin ${weaker}'ya göre çok daha güçlü. Bu kombinasyon genellikle ${weaker}'yı kısıtlar; bütçeni daha dengeli dağıtmayı düşün.`;
}

/**
 * GPU tier → minimum önerilen PSU watt.
 * PSU tier'ı da watt karşılığı ile tutuluyor, kıyaslama için.
 */
const gpuPsuRequirements = {
  temel: 500,
  orta: 600,
  iyi: 700,
  ust: 850,
  overkill: 1000
};

const psuTierWattage = {
  temel: 550,
  orta: 650,
  iyi: 750,
  ust: 850
};

export function checkGpuPsu(gpuTier, psuTier) {
  const required = gpuPsuRequirements[gpuTier];
  const provided = psuTierWattage[psuTier];
  if (!required || !provided) return null;
  if (provided < required) {
    return `${gpuTier.toUpperCase()} GPU için minimum ${required}W PSU önerilir, seçtiğin PSU yaklaşık ${provided}W. Daha güçlü PSU'ya geçmeyi düşün.`;
  }
  return null;
}

/**
 * Anakart tier'ı → desteklediği RAM nesli (yaklaşık).
 * "temel" anakartlar genellikle DDR4, "iyi/ust" DDR5.
 */
const motherboardRamCompat = {
  temel: ["ddr4"],
  orta: ["ddr4", "ddr5"],
  iyi: ["ddr5"],
  ust: ["ddr5"]
};

/**
 * @param {"ddr4"|"ddr5"} ramGen
 * @param {string} motherboardTier
 */
export function checkRamMotherboard(ramGen, motherboardTier) {
  const compat = motherboardRamCompat[motherboardTier];
  if (!compat) return null;
  if (!compat.includes(ramGen)) {
    return `${ramGen.toUpperCase()} RAM seçtiğin anakart tier'ı ile uyumsuz olabilir. Aynı nesil RAM + anakart seçmeye dikkat et.`;
  }
  return null;
}

/**
 * RAM tier'ından DDR neslini çıkarır (spec içinde "DDR4" / "DDR5" arayarak).
 * Engine'in içinde kolaylık için.
 */
export function getRamGeneration(ramTierSpec) {
  if (!ramTierSpec) return null;
  if (ramTierSpec.includes("DDR5")) return "ddr5";
  if (ramTierSpec.includes("DDR4")) return "ddr4";
  return null;
}
