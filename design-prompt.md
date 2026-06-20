# fihrist — Claude Design Promtu

> **Kullanım:** Aşağıdaki "PROMPT" bloğunu olduğu gibi **Claude Design**'a (https://claude.ai/design) yapıştır. Çalışan UI (React) + design system üretir. Tasarımı orada iterasyona sok; onaylanınca çıktıya göre `PLAN.md` (teknik plan) oluşturulur.
> **Akış (design-first):** bu prompt → Claude Design'da tasarım + düzenleme → onay → PLAN.md.

---

## PROMPT

# fihrist — Kişisel Rehber Uygulaması

## Rol & Bağlam
Sen kıdemli bir ürün tasarımcısısın. **fihrist** adında bir kişisel rehber (contacts) uygulamasının yüksek-doğrulukta, çalışan UI'ını üret. **Mobil öncelikli, responsive** (telefon + masaüstü aynı tasarım dili). Arayüz dili **tamamen Türkçe**. Stil: modern, sade, hızlı, rehber-odaklı. Karanlık mod destekli.

## Ekranlar

### 1. Kişi Listesi (ana ekran)
- Üstte **arama çubuğu** (placeholder "Ara: ad veya telefon", yazarken canlı filtre).
- Aramanın altında **grup filtre çipleri**: "Tümü", "Aile", "İş", "Arkadaş" (yatay kaydırılır).
- **Alfabetik bölümlenmiş liste**; sağ kenarda **A-Z hızlı indeks barı** (Türkçe sıra: A,B,C,Ç,D...İ,I...Ş...) → harfe dokun, o bölüme kay.
- Liste satırı: yuvarlak avatar (baş harfler), ad-soyad, birincil telefon (etiket: ev/iş/cep), varsa küçük grup rozeti.
- Sağ-alt **FAB ("+")** → yeni kişi. Masaüstünde sağ-üst "+ Kişi" butonu.
- Durumlar: yükleniyor (skeleton satırlar), boş ("Henüz kişi yok" + "Kişi ekle" CTA), hata (yeniden dene).

### 2. Kişi Detayı
- Üstte büyük avatar + ad-soyad.
- **Telefonlar** listesi: her satır etiket (ev/iş/cep) + numara + satır eylemleri (Ara, Kopyala).
- E-posta (Kopyala/Gönder), Not (çok satırlı metin).
- **Ait olduğu gruplar** (rozetler).
- Üstte eylemler: Düzenle, Sil (sil onay diyaloğu).

### 3. Kişi Ekle / Düzenle
- Form alanları: **Ad** (zorunlu), Soyad, **Telefonlar** (dinamik liste — her satır: etiket seçici ev/iş/cep + numara + sil; altta "Telefon ekle"), E-posta, Not (çok satırlı), **Gruplar** (çoklu seçim çipleri).
- Alt/üst: Kaydet (form geçerliyse aktif), İptal. Doğrulama hataları inline.

### 4. Gruplar
- Grup listesi; her satır: grup adı + kişi sayısı.
- "Yeni grup" (ad gir), satırda Yeniden adlandır + Sil (sil onayı: "Kişiler silinmez, sadece gruptan çıkarılır").

## Tasarım Sistemi
- **Renk:** primary (sıcak, güven veren tek ana renk — ör. indigo/teal), nötr gri ölçeği (yüzey/kenarlık/metin), danger (sil için kırmızı), success.
- **Tipografi:** sans-serif (Inter), başlık / gövde / etiket ölçeği; Türkçe karakterler net.
- **Spacing:** 4px grid. **Köşe:** orta yuvarlaklık (radius-md). Avatar: baş harfli renkli daireler.
- **Bileşenler:** Card, Button (primary/ghost/danger), TextField, Select, Chip (grup filtre + seçim), Avatar, ListItem, Dialog, FAB, Skeleton, Toast, EmptyState.

## Etkileşim
- Arama: canlı filtre. Grup çipi + arama birlikte → kesişim.
- Ekle/Sil sonrası liste anında güncellenir; hata olursa toast + geri al.
- Dokunma hedefleri ≥44px. Kontrast WCAG AA.

## Çıktı Beklentisi
Çalışan **React** UI, responsive (mobil + masaüstü). 8-10 **gerçekçi Türkçe dummy kişi** (ör. "Ahmet Yılmaz", "Ayşe Demir"), birkaç grup ("Aile", "İş", "Arkadaş"), çoklu telefon örnekleri. Tüm metinler Türkçe. Tutarlı bir design system kur.
