<p align="center">
  <img src="assets/icon.png" width="128" height="128" alt="Zikirmatik Logo">
</p>

# Zikirmatik - Modern Dijital Tesbih

[![App Store](https://img.shields.io/badge/App_Store-Sıraya_Alındı-007AFF?style=for-the-badge&logo=apple)](https://github.com/eminaydin/zikirmatik)

Zikirmatik, manevi yolculuğunuzda size eşlik etmek için tasarlanmış, modern ve kullanımı kolay bir dijital tesbih uygulamasıdır. Sakin renkleri, okunaklı Arapça yazısı ve sade arayüzüyle zikirlerinizi her an, her yerde takip edebilirsiniz.

<p align="center">
  <img src="docs/images/tr/banner.png" alt="Zikirmatik ekranları" width="100%">
</p>

[English Version Below](#english)

---

## 📸 Ekran Görüntüleri

|                    Ana Ekran                    |                   Gündüz Teması                    |                   Kenar Menüsü                    |
| :---------------------------------------------: | :------------------------------------------------: | :-----------------------------------------------: |
| <img src="docs/images/tr/home.png" width="240"> |  <img src="docs/images/tr/light.png" width="240">  | <img src="docs/images/tr/drawer.png" width="240"> |
|                  **Öneriler**                   |              **Geçmiş ve İstatistik**              |                  **Yeni Zikir**                   |
| <img src="docs/images/tr/list.png" width="240"> | <img src="docs/images/tr/history.png" width="240"> |  <img src="docs/images/tr/new.png" width="240">   |

---

## 🕊️ Neden Zikirmatik?

Zikir çekerken araya giren, maneviyatı ve odaklanmayı bozan gereksiz reklamlardan rahatsız olduğum için bu uygulamayı geliştirdim.

Zikirmatik **tamamen ücretsizdir** ve her zaman öyle kalacaktır. Uygulamamız **hiçbir şekilde kişisel veri toplamaz, kullanmaz ve hiçbir zaman da kullanmayacaktır.** Sizin de huzur içinde zikir çekebilmeniz için reklamsız, sade ve güvenli bir deneyim sunmaya devam edeceğiz.

---

## ✨ Özellikler

- **🌙 Gece ve Gündüz Teması:** Telefonun ayarını izler; istersen açık ya da koyu temayı kendin seçersin.
- **⭕ Kolay Sayım:** Halkanın çevresindeki geniş alana dokunarak say. Sayarken üst menü gizlenir, ekran sadeleşir.
- **🔁 Hızlı Geçiş:** Ana ekranın altındaki son zikirler arasında tek dokunuşla geçiş yap.
- **📚 Kaynaklı Öneriler:** Anlamı ve kaynağıyla birlikte hazır zikir ve dualar.
- **➕ Kendi Zikrin:** Okunuşu, Arapçası ve hedefiyle kendi zikirlerini ekle.
- **∞ Serbest Mod:** Hedef olmadan say; halka her 33'te bir dolar.
- **📊 Geçmiş ve İstatistik:** Günlük ve haftalık toplamlar, son 7 günün grafiği, yarım kalan zikirleri sürdürme.
- **🔔 Günlük Hatırlatıcı:** Seçtiğin saatte zikir hatırlatması.
- **📳 Haptik Geri Bildirim:** Her sayımda gerçek bir tesbih hissi veren dokunsal geri bildirim.
- **🌐 6 Dil:** Türkçe, İngilizce, Almanca, Fransızca, Rusça ve Boşnakça.
- **📴 Çevrimdışı Çalışma:** İnternete bağlı olmasanız bile verileriniz cihazınızda güvenle saklanır.

## 🛠️ Kullanılan Teknolojiler

- **Framework:** Expo & React Native
- **Dil:** TypeScript
- **Depolama:** AsyncStorage

## 🚀 Kurulum

Projeyi yerel olarak çalıştırmak isterseniz:

1. Depoyu klonlayın:
   ```bash
   git clone https://github.com/eminaydin/zikirmatik.git
   ```
2. Gerekli paketleri kurun:
   ```bash
   npm install
   ```
3. Uygulamayı başlatın:
   ```bash
   npx expo start
   ```

### Mağaza görselleri

App Store görselleri ve bu sayfadaki ekran görüntüleri uygulamanın kendi renkleri, yazı tipleri ve metinleriyle üretilir:

```bash
node store/screenshots/render.mjs        # 6 dil; ya da: node store/screenshots/render.mjs tr en
python store/screenshots/fix_images.py   # saydamlığı kaldırır, ölçüleri kontrol eder
```

Görseller `store/output/ios/<dil>/` altına iPhone 1206×2622 ve 1320×2868 ölçülerinde yazılır.

## 📄 Gizlilik Politikası

Kullanıcı gizliliğine önem veriyoruz. Uygulamamız hiçbir şekilde kişisel veri toplamaz. Detaylı politikaya [buradan](PRIVACY_POLICY.md) ulaşabilirsiniz.

## 🤝 Destek

Bir sorunla karşılaştıysanız veya öneriniz varsa lütfen [Issues](https://github.com/eminaydin/zikirmatik/issues) kısmından bildirin.

---

<a name="english"></a>

# Zikirmatik - Modern Digital Tasbih

Zikirmatik is a modern and easy-to-use digital tasbih app designed to accompany you on your spiritual journey, with calm colours, clear Arabic text and a simple interface.

<p align="center">
  <img src="docs/images/en/banner.png" alt="Zikirmatik screens" width="100%">
</p>

## 📸 Screenshots

|                      Home                       |                    Light Theme                     |                     Side Menu                     |
| :---------------------------------------------: | :------------------------------------------------: | :-----------------------------------------------: |
| <img src="docs/images/en/home.png" width="240"> |  <img src="docs/images/en/light.png" width="240">  | <img src="docs/images/en/drawer.png" width="240"> |
|                 **Suggestions**                 |             **History and Statistics**             |                   **New Dhikr**                   |
| <img src="docs/images/en/list.png" width="240"> | <img src="docs/images/en/history.png" width="240"> |  <img src="docs/images/en/new.png" width="240">   |

## 🕊️ Why Zikirmatik?

I developed this app because I was frustrated with annoying ads that disrupt spiritual focus during dhikr.

Zikirmatik is **completely free** and will always remain so. Our app **does not collect or use your personal data in any way, nor will it ever.** We will continue to provide an ad-free, simple, and secure experience so you can focus on your spirituality in peace.

## ✨ Features

- **🌙 Day and Night Themes:** Follows your phone's setting, or choose light or dark yourself.
- **⭕ Easy Counting:** Tap anywhere around the ring to count. The top bar hides while you count.
- **🔁 Quick Switching:** Switch between your recent dhikr with one tap at the bottom of the home screen.
- **📚 Suggestions with Sources:** Ready-made dhikr and prayers with their meaning and source.
- **➕ Your Own Dhikr:** Add your own dhikr with transliteration, Arabic text and a target.
- **∞ Free Mode:** Count without a target; the ring fills every 33.
- **📊 History and Statistics:** Daily and weekly totals, a 7-day chart, and continuing unfinished dhikr.
- **🔔 Daily Reminder:** A reminder at the time you choose.
- **📳 Haptic Feedback:** Tactile feedback that gives the feeling of a real tasbih.
- **🌐 6 Languages:** Turkish, English, German, French, Russian and Bosnian.
- **📴 Offline Mode:** Your data is stored securely on your device even without an internet connection.

## 📄 Privacy Policy

We value user privacy. Our app does not collect any personal data. You can access the detailed policy [here](PRIVACY_POLICY.md).

## 🤝 Support

If you encounter any issues or have suggestions, please report them via [Issues](https://github.com/eminaydin/zikirmatik/issues).

---

© 2026 Emin Aydın. Tüm hakları saklıdır.
