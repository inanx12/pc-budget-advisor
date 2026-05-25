// engine/warnings.js
// Uyumsuzluk uyarıları — hesaplama değil, flag mantığı.
// Tier skorları arasındaki fark ≥ 2 ise uyarı üretir.
// Benchmark, FPS, yüzde yok — sadece "bu kombinasyon iyi eşleşmez" der.

/**
 * Parça paketinde uyumsuzluk olup olmadığını kontrol eder.
 *
 * @param {object} parts - { cpu: {score, name}, gpu: {score, name}, ... }
 * @returns {string[]} uyarı mesajları listesi (Türkçe)
 */
export function checkWarnings(parts) {
  const warnings = [];

  const cpu = parts.cpu;
  const gpu = parts.gpu;
  const ram = parts.ram;
  const psu = parts.psu;

  // 1. GPU >> CPU → CPU bottleneck
  if (cpu && gpu && gpu.score - cpu.score >= 2) {
    warnings.push(
      `GPU tier'ı (${gpu.name}) CPU tier'ına (${cpu.name}) göre çok yüksek — ` +
      `CPU darboğaz olacak, GPU'nun tüm gücünü kullanamazsın.`
    );
  }

  // 2. CPU >> GPU → overkill CPU, GPU kısıtlar
  if (cpu && gpu && cpu.score - gpu.score >= 2) {
    warnings.push(
      `CPU tier'ı (${cpu.name}) GPU tier'ına (${gpu.name}) göre çok yüksek — ` +
      `GPU kısıtlayacak, CPU'ya verdiğin fazladan paranın karşılığını alamazsın.`
    );
  }

  // 3. RAM sistemin geri kalanına göre zayıf
  if (cpu && gpu && ram) {
    const avgCoreScore = (cpu.score + gpu.score) / 2;
    if (avgCoreScore - ram.score >= 2) {
      warnings.push(
        `RAM tier'ı (${ram.name}) CPU/GPU'ya göre zayıf — ` +
        `özellikle modern oyunlarda ve çok sekmeli kullanımda tıkanıklık yaşayabilirsin.`
      );
    }
  }

  // 4. PSU yüksek GPU için yetersiz (tier bazlı kaba kontrol)
  if (gpu && psu && gpu.score >= 3 && psu.score <= 1) {
    warnings.push(
      `PSU tier'ı (${psu.name}) seçilen GPU tier'ı (${gpu.name}) için yetersiz olabilir — ` +
      `watt ihtiyacını mutlaka kontrol et.`
    );
  }

  return warnings;
}
