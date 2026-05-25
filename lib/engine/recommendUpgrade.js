// engine/recommendUpgrade.js
// Upgrade önerisi. Mevcut parçaları hedef build ile kıyaslar,
// öncelik sırasına göre neyi upgrade etmek gerektiğini söyler.
//
// BÜTÇE SEMANTİĞİ: Bu bütçe "upgrade'e ne kadar vereceğim" değil,
// "sistemim toplamda ne kadar değerinde olsun" demektir. Hedefi belirler.
// Kullanıcı bu hedefe göre upgrade listesini görür, ne kadarını
// yapacağına kendisi karar verir.

import { tiers } from "../data/tiers.js";
import { useCases } from "../data/useCases.js";
import { checkWarnings } from "./warnings.js";
import { recommendBuild } from "./recommendBuild.js";

/**
 * Upgrade önerisi üretir.
 *
 * @param {object} input
 * @param {number} input.budget        - hedef sistem bütçesi (TL)
 * @param {string} input.useCase       - useCase key
 * @param {object} input.currentParts  - { cpu: "orta", gpu: "temel", ... }
 *                                       (tier ADI — "orta", "iyi" gibi)
 *                                       Eksik parçalar = "elinde yok"
 * @returns {object}
 *   {
 *     useCase, useCaseLabel, budget,
 *     upgrades: [...],       // öncelik sırasında (yüksek → düşük)
 *     sufficient: [...],     // zaten yeterli parçalar
 *     missing: [...],        // kullanıcıda olmayan parçalar (yeni alacak)
 *     totalUpgradeCost: { min, max, hasUnbounded },
 *     warnings: string[],
 *     error?: string
 *   }
 */
export function recommendUpgrade({ budget, useCase, currentParts = {} }) {
  // Önce hedef build'i hesapla — upgrade kıyaslaması bu hedefe göre
  const target = recommendBuild({ budget, useCase });
  if (target.error) return target;

  const useCaseData = useCases[useCase];
  const weights = useCaseData.weights;

  const upgrades = [];
  const sufficient = [];
  const missing = [];

  let upgradeMin = 0;
  let upgradeMax = 0;
  let hasUnbounded = false;

  for (const [component, targetRec] of Object.entries(target.recommendations)) {
    const currentTierName = currentParts[component];

    // Kullanıcıda bu parça yok — yeni alması gerek
    if (!currentTierName) {
      missing.push(targetRec);
      const [min, max] = targetRec.priceRange;
      const unbounded = max >= 999999;
      if (unbounded) hasUnbounded = true;
      upgradeMin += min;
      upgradeMax += unbounded ? min * 2 : max;
      continue;
    }

    const currentTier = tiers[component]?.[currentTierName];
    if (!currentTier) {
      // Bilinmeyen tier ismi girilmiş — sessizce atla, UI valide etmeli
      continue;
    }

    const gap = targetRec.score - currentTier.score;

    if (gap <= 0) {
      // Mevcut parça hedef kadar veya daha iyi
      sufficient.push({
        component,
        currentTier: currentTierName,
        currentSpec: currentTier.spec,
        targetTier: targetRec.tierName,
        message:
          gap === 0
            ? "Hedef tier ile eşleşiyor, upgrade etmene gerek yok."
            : `Hedefin üstünde — bu kullanım için zaten yeterli, hatta biraz overkill.`
      });
    } else {
      // Upgrade gerekli
      const impact = weights[component] * gap; // öncelik skoru
      upgrades.push({
        component,
        currentTier: currentTierName,
        currentSpec: currentTier.spec,
        recommendedTier: targetRec.tierName,
        recommendedSpec: targetRec.spec,
        priceRange: targetRec.priceRange,
        priceFormatted: targetRec.priceFormatted,
        akakceUrl: targetRec.akakceUrl,
        gap,
        impact
      });

      const [min, max] = targetRec.priceRange;
      const unbounded = max >= 999999;
      if (unbounded) hasUnbounded = true;
      upgradeMin += min;
      upgradeMax += unbounded ? min * 2 : max;
    }
  }

  // Impact'e göre sırala (en öncelikli başta)
  upgrades.sort((a, b) => b.impact - a.impact);

  // Öncelik etiketleri ata
  upgrades.forEach((u, i) => {
    if (i === 0) u.priority = "yüksek";
    else if (i <= 2) u.priority = "orta";
    else u.priority = "düşük";
  });

  // Uyarılar: MEVCUT parçalar arasındaki uyumsuzluk
  const currentPartsForWarnings = {};
  for (const [component, tierName] of Object.entries(currentParts)) {
    const t = tiers[component]?.[tierName];
    if (t) currentPartsForWarnings[component] = { score: t.score, name: tierName };
  }
  const warnings = checkWarnings(currentPartsForWarnings);

  return {
    useCase,
    useCaseLabel: useCaseData.label,
    budget,
    upgrades,
    sufficient,
    missing,
    totalUpgradeCost: {
      min: Math.round(upgradeMin),
      max: Math.round(upgradeMax),
      hasUnbounded
    },
    warnings
  };
}
