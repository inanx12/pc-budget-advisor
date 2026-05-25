// engine/recommendBuild.js
// Sıfırdan build önerisi.
// Pure function: aynı input → aynı output. UI'dan bağımsız.

import {
  findTierByBudget,
  akakceUrl,
  formatPriceRange
} from "../data/tiers.js";
import { useCases } from "../data/useCases.js";
import { checkWarnings } from "./warnings.js";

/**
 * Sıfırdan build önerisi üretir.
 *
 * @param {object} input
 * @param {number} input.budget   - toplam bütçe (TL)
 * @param {string} input.useCase  - useCase key (ör. "oyun_aaa")
 * @returns {object}
 *   {
 *     useCase, useCaseLabel, budget,
 *     recommendations: { cpu: {...}, gpu: {...}, ... },
 *     totalEstimated: { min, max, hasUnbounded },
 *     budgetStatus: "yeterli" | "sinirda" | "yetersiz",
 *     warnings: string[],
 *     error?: string
 *   }
 */
export function recommendBuild({ budget, useCase }) {
  // Validasyon
  if (typeof budget !== "number" || budget <= 0) {
    return { error: "Geçerli bir bütçe gir." };
  }
  const useCaseData = useCases[useCase];
  if (!useCaseData) {
    return { error: `Bilinmeyen kullanım amacı: ${useCase}` };
  }

  const weights = useCaseData.weights;

  // Her komponent için: bütçe pay → tier
  const recommendations = {};
  let totalMin = 0;
  let totalMax = 0;
  let hasUnbounded = false;

  for (const [component, weight] of Object.entries(weights)) {
    const allocated = budget * weight;
    const tier = findTierByBudget(component, allocated);
    if (!tier) continue;

    const [min, max] = tier.priceRange;
    const unbounded = max >= 999999;
    if (unbounded) hasUnbounded = true;

    recommendations[component] = {
      component,
      tierName: tier.name,
      score: tier.score,
      spec: tier.spec,
      priceRange: tier.priceRange,
      priceFormatted: formatPriceRange(tier),
      allocatedBudget: Math.round(allocated),
      akakceUrl: akakceUrl(tier.akakceQuery)
    };

    totalMin += min;
    // Unbounded tier için üst sınırı min * 2 olarak tahmin et (kaba)
    totalMax += unbounded ? min * 2 : max;
  }

  // Ortanca = yaklaşık gerçekçi toplam maliyet
  // (min=0 olan tier'lar totalMin'i saçmalatıyor, ortanca daha anlamlı)
  const totalMid = (totalMin + totalMax) / 2;

  // Uyumsuzluk uyarıları için sadeleştirilmiş parça objesi
  const partsForWarnings = Object.fromEntries(
    Object.entries(recommendations).map(([k, v]) => [
      k,
      { score: v.score, name: v.tierName }
    ])
  );
  const warnings = checkWarnings(partsForWarnings);

  // Bütçe durumu (ortanca üzerinden — min=0 hatasına düşmemek için)
  let budgetStatus;
  if (budget >= totalMax) budgetStatus = "yeterli";
  else if (budget >= totalMid) budgetStatus = "sinirda";
  else budgetStatus = "yetersiz";

  return {
    useCase,
    useCaseLabel: useCaseData.label,
    budget,
    recommendations,
    totalEstimated: {
      min: Math.round(totalMin),
      max: Math.round(totalMax),
      hasUnbounded
    },
    budgetStatus,
    warnings
  };
}
