// data/useCases.js
// Her use case için komponent ağırlıkları. Toplam = 1.0
// Engine bütçeyi bu ağırlıklara göre dağıtır, sonra dağıtılan bütçeye
// uyan en yüksek tier'ı seçer.
//
// Ağırlık değiştirmek istersen toplamı 1.0'da tut.

export const useCases = {
  oyun_rekabetci: {
    label: "Oyun (Rekabetçi - Yüksek FPS)",
    description: "CS2, Valorant, LoL, Fortnite gibi yüksek FPS hedefli oyunlar",
    weights: {
      cpu: 0.30,
      gpu: 0.25,
      ram: 0.20,
      ssd: 0.05,
      psu: 0.08,
      motherboard: 0.07,
      case: 0.05
    }
  },

  oyun_aaa: {
    label: "Oyun (AAA - Yüksek Grafik)",
    description: "Cyberpunk, Starfield, Hellblade gibi grafik ağırlıklı oyunlar",
    weights: {
      cpu: 0.20,
      gpu: 0.40,
      ram: 0.15,
      ssd: 0.08,
      psu: 0.07,
      motherboard: 0.06,
      case: 0.04
    }
  },

  video_editing: {
    label: "Video Editing / İçerik Üretimi",
    description: "Premiere, DaVinci Resolve, render iş yükleri, 4K kurgu",
    weights: {
      cpu: 0.30,
      gpu: 0.20,
      ram: 0.25,
      ssd: 0.12,
      psu: 0.05,
      motherboard: 0.05,
      case: 0.03
    }
  },

  genel_kullanim: {
    label: "Genel Kullanım",
    description: "Ofis, tarayıcı, hafif iş yükleri, ders/öğrenci kullanımı",
    weights: {
      cpu: 0.30,
      gpu: 0.10,
      ram: 0.20,
      ssd: 0.20,
      psu: 0.08,
      motherboard: 0.07,
      case: 0.05
    }
  }
};

// Engine kolaylığı için use case key listesi
export const useCaseKeys = Object.keys(useCases);
