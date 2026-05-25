// data/tiers.js
// PC Bütçe & Upgrade Danışmanı - Komponent tier verileri
//
// FİYATLAR: TL, [min, max] aralık. DRAM/NAND krizine göre güncellendi.
// İnan: Akakçe'den doğrulayıp güncelle. Ayda 1 kez yeterli.
//
// score (1-5): uyumsuzluk uyarısı için sayısal tier puanı.
// spec: kullanıcıya gösterilen Türkçe açıklama.
// akakceQuery: arama linki üretmek için kullanılır.
//
// SINIR DEĞER KURALI:
//   Aralıklar bitişik (temel [0,5700], orta [5700,10000]).
//   Sınırdaki fiyat (örn. 5700) ALT tier'a aittir (temel).
//   findTierByPrice ve findTierByBudget bunu garanti eder (aynı mantık).

export const lastUpdated = "2026-04-22";

export const tiers = {
  cpu: {
    temel: {
      score: 1,
      spec: "6 çekirdek giriş seviyesi (i3-12100F / Ryzen 5 5500 sınıfı)",
      priceRange: [0, 5700],
      akakceQuery: "i3 12100f ryzen 5 5500"
    },
    orta: {
      score: 2,
      spec: "6 çekirdek modern (i5-12400F / Ryzen 5 7500F sınıfı)",
      priceRange: [5700, 10000],
      akakceQuery: "i5 12400f ryzen 5 7500f"
    },
    iyi: {
      score: 3,
      spec: "8-14 çekirdek modern (i5-14600KF / Ryzen 7 7700X sınıfı)",
      priceRange: [10000, 15000],
      akakceQuery: "i5 14600kf ryzen 7 7700x"
    },
    ust: {
      score: 4,
      spec: "12+ çekirdek üst seviye (i7-14700K / Ryzen 7 9700X sınıfı)",
      priceRange: [15000, 999999],
      akakceQuery: "i7 14700k ryzen 7 9700x"
    }
  },

  gpu: {
    temel: {
      score: 1,
      spec: "1080p Düşük-Orta (RX 6600 / RTX 3050 sınıfı)",
      priceRange: [0, 15700],
      akakceQuery: "rx 6600 rtx 3050"
    },
    orta: {
      score: 2,
      spec: "1080p Yüksek / 1440p Orta (RX 7600 / RTX 4060 sınıfı)",
      priceRange: [15700, 30000],
      akakceQuery: "rx 7600 rtx 4060"
    },
    iyi: {
      score: 3,
      spec: "1440p Yüksek (RX 7700 XT / RTX 4070 sınıfı)",
      priceRange: [30000, 60000],
      akakceQuery: "rx 7700 xt rtx 4070"
    },
    ust: {
      score: 4,
      // FIX: üst sınırı 70000'e çekildi (overkill ile overlap'i önlemek için)
      spec: "1440p Ultra / 4K Orta (RX 7900 XT / RTX 4070 Ti Super sınıfı)",
      priceRange: [60000, 70000],
      akakceQuery: "rx 7900 xt rtx 4070 ti super"
    },
    overkill: {
      score: 5,
      spec: "4K Ultra (RTX 4090 / 5090 sınıfı)",
      priceRange: [70000, 999999],
      akakceQuery: "rtx 4090 rtx 5090"
    }
  },

  ram: {
    temel: {
      score: 1,
      spec: "DDR4 3200MT/s, 16GB",
      priceRange: [0, 11000],
      akakceQuery: "ddr4 3200 16gb"
    },
    orta: {
      score: 2,
      spec: "DDR4 3600MT/s, 32GB",
      priceRange: [11000, 28000],
      akakceQuery: "ddr4 3600 32gb"
    },
    iyi: {
      score: 3,
      spec: "DDR5 6000MT/s, 32GB",
      priceRange: [28000, 62000],
      akakceQuery: "ddr5 6000 32gb"
    },
    ust: {
      score: 4,
      spec: "DDR5 6400MT/s+, 32GB+",
      priceRange: [62000, 999999],
      akakceQuery: "ddr5 6400 32gb"
    }
  },

  // NOT: SSD tier'ları NAND krizinde Gen 3/4 fiyatları çakıştığı için
  // kapasite/hız odaklı yeniden düzenlendi. Gen 3 vs Gen 4 ayrımı
  // kullanıcı için anlamlı bir karar değil; 1TB vs 2TB öyle.
  ssd: {
    temel: {
      score: 1,
      spec: "SATA SSD, 500GB (bütçe çok kısıtlıysa)",
      priceRange: [0, 5500],
      akakceQuery: "sata ssd 500gb"
    },
    orta: {
      score: 2,
      spec: "NVMe 1TB (Gen 3 veya Gen 4)",
      priceRange: [5500, 7000],
      akakceQuery: "nvme ssd 1tb"
    },
    iyi: {
      score: 3,
      spec: "NVMe 2TB (Gen 4)",
      priceRange: [7000, 9000],
      akakceQuery: "nvme gen 4 2tb"
    },
    overkill: {
      score: 4,
      spec: "Gen 5 NVMe, 1TB+ (hız meraklısı)",
      priceRange: [9000, 999999],
      akakceQuery: "nvme gen 5 1tb"
    }
  },

  psu: {
    temel: {
      score: 1,
      spec: "550W, 80+ Bronze",
      priceRange: [0, 3000],
      akakceQuery: "550w 80 bronze psu"
    },
    orta: {
      score: 2,
      spec: "650W, 80+ Bronze/Gold",
      priceRange: [3000, 4500],
      akakceQuery: "650w 80 gold psu"
    },
    iyi: {
      score: 3,
      spec: "750W, 80+ Gold",
      priceRange: [4500, 6500],
      akakceQuery: "750w 80 gold psu"
    },
    ust: {
      score: 4,
      spec: "850W+, 80+ Gold/Platinum, modüler",
      priceRange: [6500, 999999],
      akakceQuery: "850w 80 gold modular psu"
    }
  },

  motherboard: {
    temel: {
      score: 1,
      spec: "Giriş seviyesi (B450 / A520 / B660 sınıfı)",
      priceRange: [0, 4500],
      akakceQuery: "b450 b660 anakart"
    },
    orta: {
      score: 2,
      spec: "Orta seviye (B650 / B760 sınıfı)",
      priceRange: [4500, 7000],
      akakceQuery: "b650 b760 anakart"
    },
    iyi: {
      score: 3,
      spec: "Üst-orta (B650E / Z790 sınıfı)",
      priceRange: [7000, 12000],
      akakceQuery: "b650e z790 anakart"
    },
    ust: {
      score: 4,
      spec: "Üst seviye (X670E / Z890 sınıfı)",
      priceRange: [12000, 999999],
      akakceQuery: "x670e z890 anakart"
    }
  },

  case: {
    temel: {
      score: 1,
      spec: "Temel ATX kasa, sınırlı havalandırma",
      priceRange: [0, 2000],
      akakceQuery: "atx bilgisayar kasa"
    },
    orta: {
      score: 2,
      spec: "Mid-tower, mesh ön panel, 2-3 fanlı",
      priceRange: [2000, 4000],
      akakceQuery: "mesh airflow kasa"
    },
    iyi: {
      score: 3,
      spec: "Premium hava akışı, kablo yönetimi, 3+ fan",
      priceRange: [4000, 7000],
      akakceQuery: "premium airflow kasa"
    },
    ust: {
      score: 4,
      spec: "Üst seviye, cam panel, dahili fan kontrolü",
      priceRange: [7000, 999999],
      akakceQuery: "premium cam panel kasa"
    }
  }
};

// ─────────────────────────────────────────────────────────
// Helper fonksiyonlar
// ─────────────────────────────────────────────────────────

/**
 * Akakçe arama URL'i üretir.
 */
export function akakceUrl(query) {
  return `https://www.akakce.com/arama/?q=${encodeURIComponent(query)}`;
}

/**
 * Bir komponent kategorisi için tier listesini score artan sırada döner.
 * Her tier objesine `name` alanı eklenir.
 */
export function getTierList(component) {
  return Object.entries(tiers[component] || {})
    .map(([name, data]) => ({ name, ...data }))
    .sort((a, b) => a.score - b.score);
}

/**
 * Verilen fiyata/bütçeye karşılık gelen tier'ı döndürür.
 *
 * Kural: en düşük tier'dan başla, `amount <= tier.max` olan ilk tier'ı döndür.
 * Sınır değer ALT tier'a gider (örn. 5700 TL = temel, orta değil).
 *
 * Bu fonksiyon hem "kullanıcı ne aldı?" (fiyattan tier) hem de
 * "kullanıcı ne alabilir?" (bütçeden tier) sorularını aynı şekilde cevaplar.
 *
 * @param {string} component - "cpu" | "gpu" | ...
 * @param {number} amount    - TL (fiyat veya komponente ayrılan bütçe)
 * @returns {object|null}    - tier objesi veya null (geçersiz input)
 */
export function findTierByAmount(component, amount) {
  const list = getTierList(component);
  if (list.length === 0 || amount < 0) return null;

  for (const tier of list) {
    const [, max] = tier.priceRange;
    if (amount <= max) return tier;
  }
  // Tüm tier'ların max'ını aşıyor → en üst tier
  return list[list.length - 1];
}

// Readability için takma isimler (aynı fonksiyon, farklı semantik niyet):
export const findTierByPrice  = findTierByAmount; // "bu kadar ödedim"
export const findTierByBudget = findTierByAmount; // "bu kadar ayırdım"

/**
 * Fiyat aralığını kullanıcı dostu formatta yazdırır.
 * "5.700 TL'ye kadar", "5.700 - 10.000 TL", "15.000 TL+"
 */
export function formatPriceRange(tier) {
  const [min, max] = tier.priceRange;
  if (min === 0) return `${max.toLocaleString("tr-TR")} TL'ye kadar`;
  if (max >= 999999) return `${min.toLocaleString("tr-TR")} TL+`;
  return `${min.toLocaleString("tr-TR")} - ${max.toLocaleString("tr-TR")} TL`;
}
