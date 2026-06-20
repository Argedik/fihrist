# fihrist — Teknik Plan (PLAN.md)

> **Bu dosya hem teknik plan hem de resume çapasıdır.** Context dolar / oturum sıfırlanırsa, yeni oturum **en üstteki "DURUM & SONRAKİ ADIM" bloğunu** okuyarak kaldığı yerden devam eder. Kaynak tasarım: [`design/fihrist.dc.html`](design/fihrist.dc.html) (Claude Design çıktısı, 717 satır, 56KB — **tek doğru kaynak / source of truth**).

---

## ▶ DURUM & SONRAKİ ADIM  _(resume çapası — her oturum BURAYI önce oku)_

- **Mevcut faz:** **TAMAMLANDI** ✅ (FAZ 0/1/2/3/5 hepsi bitti; FAZ 4 mobil İPTAL). **v0.1.1** — web (birebir tasarım) + api (NestJS+Drizzle+Postgres) + contracts (orval client) tam entegre; local↔api CRUD.
- **Son güncelleme:** 2026-06-21
- **Deploy:** config HAZIR — **Render (web+api) + Neon**; `render.yaml` (migrate→build, secrets sync:false, fromService URL'ler) + paylaşılan-secret kapısı (`x-api-key`, API_SECRET set ise) + `DEPLOY.md` adım-adım. **Sıradaki = kullanıcı konsol adımları** (Neon proje → DATABASE_URL/MIGRATE; Render Blueprint → secret'lar). Build/biome/e2e + guard (401/200) doğrulandı.
- **Bloke eden:** deploy = kullanıcı cloud hesapları (Neon + Render) + secret'lar (konsol). Geri kalan otonom değil (gizli/konsol).
- **Bloke eden:** yok. (Neon prod = deploy-zamanı DATABASE_URL + ?sslmode=require; dev Docker PG ile tam çalışıyor.)
- **apps/web doğrulama:** `pnpm --filter web dev` · `build` temiz · `test:e2e` = 14/14 (§9). Görsel birebir: §6 + kullanıcı (support.js yok).
- **apps/api doğrulama:** `pnpm --filter api db:up && db:migrate && db:seed && start` (API :3100, docs /api-docs; Docker PG :5433) · `build` temiz · `test:e2e` = 11/11 (contacts+groups CRUD, rename-propagasyon, delete-koruma) · `openapi` → packages/contracts/openapi.json (8 endpoint). Web api-modu: `VITE_REPO_MODE=api VITE_API_URL=http://localhost:3100 pnpm --filter web dev` → 27 kişi API'den render (CORS+şekil ✓).

**Nasıl devam edilir (yeni oturum için):**
1. Bu bloğu + §2 Kararlar Günlüğü'nü oku (kapsam ve kalıcılık kararları orada — yeniden sorma).
2. §7 Faz Checklist'te `[ ]` olan ilk maddeyi bul = sıradaki iş.
3. §8 Envanter'de o işe karşılık gelen satırın **ilgili yüzey hücresini** (`Web` ya da `Mobil`) işe başlarken `🔨`, bitince `✅` yap (varsayılan `⬜`).
4. Tasarım detayında tereddüt → §6'ya bak; §6 yetmezse `design/fihrist.dc.html`'in ilgili satırına git (§6'da satır referansları var).
5. Faz bitince bu bloğun "Mevcut faz / Sıradaki eylem" satırlarını güncelle.

---

## 1. Proje Özeti

**fihrist** — kişisel telefon rehberi. Tek kullanıcı, **auth yok** (tek ortak backend, login yok). Divan otonom geliştirme sistemiyle yönetilen proje.

**Çekirdek yetenekler (tasarımdan birebir):**
- Kişi CRUD: ad (zorunlu), soyad, çoklu telefon (etiket `cep`/`ev`/`iş` + numara), e-posta, not, grup üyelikleri.
- Türkçe alfabetik bölümlenmiş liste + sağda A-Z **thumb index** (Türkçe sıra).
- Canlı arama (ad + telefon rakamı) — harf moduyla ayrı "search" modu.
- Grup CRUD (ekle / yeniden adlandır / sil) + grup filtresi.
- Detay "fiş" kartı (ara/kopyala eylemleri), ekle/düzenle formu, onay diyaloğu, grup diyaloğu, geri-al'lı toast.
- Gündüz/Gece tema + kapak rengi (Cognac/Bordo/Lacivert/Yosun).
- Responsive: geniş ekran = iki-sayfa açılan kitap, dar ekran = tek sayfa (**820px** kırılımı).

---

## 2. Kararlar Günlüğü  _(decisions log — sabit; yeniden sorma)_

| # | Karar | Değer | Gerekçe / Kaynak |
|---|---|---|---|
| D1 | **Kapsam** | **2 yüzey** (apps/web + apps/api NestJS+Neon + packages/contracts). _~~apps/mobile Flutter~~ İPTAL — kullanıcı kararı 2026-06-20: mobil gerek yok._ | Kullanıcı kararı 2026-06-19 (3 yüzey) → 2026-06-20 (mobil iptal). |
| D2 | **Kalıcılık (v1)** | **Local-first** (web=localStorage, mobil=local DB) | Kullanıcı kararı 2026-06-19. Tasarımda kalıcılık yok; v1 ağ bağımsız çalışır. |
| D3 | **D1+D2 uzlaşması** | Clean Architecture **repository-swap**: domain/use-case kalıcılıktan bağımsız. v1 varsayılan repo = `LocalRepository`. `ApiRepository` (NestJS'e bağlanır) kodlanır + flag'le kapalı gelir. apps/api + Neon **scaffold + şema + endpoint** olarak kurulur ve çalışır; frontend'ler v1'de local repo'ya bakar. "Backend'e geç" = adapter değiştir. | D1 "tüm yüzeyler kurulsun" + D2 "v1 local" ancak böyle aynı anda sağlanır. AI uzlaşması (Clean Arch zaten K4 zorunlu). _Kullanıcı isterse v1'i doğrudan API'ye bağlamak D2'yi değiştirir._ |
| D4 | **Auth** | Yok | `project_fihrist_intake_state` + tasarımda login yok. |
| D5 | **Stack** | Web=TanStack Start/Query + Tailwind · Mobil=Flutter · API=NestJS+Drizzle+Neon · Contracts=OpenAPI (orval web / openapi-gen flutter) · VCS=GitHub · Task=`local_docs/` | `project_divan_v2_stack` K3. |
| D6 | **Mimari** | Clean Architecture (domain/application/infrastructure/presentation) + SOLID/DRY/KISS/YAGNI | K4. |
| D7 | **Klasör düzeni** | `apps/{api,web,mobile}`, `packages/contracts`, `local_docs/` — repo kökünde | K5. Proje klasörü: `~/Masaüstü/amel-tech/fihrist/`. |
| D8 | **Tasarım sadakati** | **Birebir** — §6'daki tüm spesifikler (tema token'ları, 820px, TR sıralama, 5 overlay, thumb index, kapak enum'u) kabul kriteridir | Kullanıcı: "tasarıma birebir uyacak". |
| D9 | **Tasarım dili çevirisi** | `design/fihrist.dc.html` Claude Design'ın `DCLogic`/`x-dc` DSL'i. Web=React/TanStack'e, Mobil=Flutter'a **manuel port**. Inline style → web'de Tailwind + CSS değişkenleri, Flutter'da Theme + widget. Davranış/state makinesi birebir korunur. | DSL doğrudan çalıştırılamaz; semantik port gerekir. |
| D10 | **Kapak (cover) seçici** | v1 = **config varsayılanı Cognac**, in-app seçici YOK (tasarıma sadık). Token desteği 4 kapağı da kapsar; istenirse seçici tasarım-ötesi opsiyon. | Tasarımda `setCover` handler'ı yok; `cover` yalnız preview prop'u (satır 426). "Birebir" = seçici eklemeyi gerektirmez. |

---

## 3. Mimari & Monorepo Düzeni

```
fihrist/
├── apps/
│   ├── web/         # TanStack Router + Vite + Tailwind v4 (SPA, Clean Arch)
│   └── api/         # NestJS + Drizzle + Postgres/Neon (Clean Arch)
│                    # (apps/mobile İPTAL — kullanıcı 2026-06-20)
├── packages/
│   └── contracts/   # OpenAPI spec + üretilen client'lar (orval/openapi-gen)
├── design/
│   └── fihrist.dc.html   # KAYNAK TASARIM (source of truth)
├── local_docs/      # task takibi (K5)
├── PLAN.md          # bu dosya
└── README.md
```

**Clean Architecture katmanları (her uygulama yüzeyinde tutarlı):**
- **domain** — `Contact`, `Phone`, `Group` entity'leri + iş kuralları (TR sıralama, doğrulama). Saf, bağımlılıksız.
- **application** — use-case'ler: `ListContacts`, `SearchContacts`, `SaveContact`, `DeleteContact`, `ListGroups`, `SaveGroup`, `RenameGroup`, `DeleteGroup`. `ContactRepository` / `GroupRepository` **arayüzlerine** bağımlı.
- **infrastructure** — repo implementasyonları: `LocalContactRepository` (localStorage / Flutter local DB) = **v1 varsayılan**; `ApiContactRepository` (contracts client) = kodlanır, flag kapalı.
- **presentation** — UI (React bileşenleri / Flutter widget'ları), tasarım birebir.

**Repository-swap (D3):** Uygulama use-case'leri yalnızca arayüze bağlı. `REPO_MODE=local|api` flag'i hangi implementasyonun enjekte edileceğini seçer. v1 = `local`.

---

## 4. Veri Modeli (Domain) — tasarımdan birebir

`design/fihrist.dc.html` `state.contacts` / `state.groups` şeklinden türetilmiştir.

```ts
// Contact
{
  id: number,            // local: max(ids)+1; api: server üretir
  ad: string,            // ZORUNLU (trim sonrası boş olamaz)
  soyad: string,         // opsiyonel
  phones: Phone[],       // 0+; kaydederken number boş olanlar elenir
  email: string,         // opsiyonel ('' = yok)
  note: string,          // opsiyonel ('' = yok)
  groups: string[],      // grup adlarına referans (string), çoklu
}
// Phone
{ label: 'cep' | 'ev' | 'iş', number: string }
// Group  → şu an düz string listesi (state.groups: string[])
//   Başlangıç: ['Aile', 'İş', 'Arkadaş']
//   'Tümü' sanal grup (filtre için, depolanmaz)
```

**Seed verisi:** `design/fihrist.dc.html` içindeki 27 kişi (Ahmet Yılmaz … Zeynep Arslan) v1 local-first seed'i olarak birebir kullanılır.

**Doğrulama kuralları:**
- `ad.trim()` boşsa → kayıt reddedilir, inline hata: **"Ad alanı zorunludur."**
- Kaydederken `phones` içinde `number.trim()` boş olan satırlar **elenir**.
- `ad`, `soyad` kaydederken trim'lenir.

---

## 5. Contracts (OpenAPI) & API — apps/api

**Endpoint'ler (REST, auth yok):**
- `GET /contacts` — tümü
- `POST /contacts` — oluştur
- `PUT /contacts/:id` — güncelle
- `DELETE /contacts/:id` — sil
- `GET /groups` · `POST /groups` · `PUT /groups/:id` (yeniden adlandır → kişilerdeki referansları da günceller) · `DELETE /groups/:id` (kişiler silinmez, gruptan çıkarılır)

**Drizzle şeması (Neon/Postgres):** `contacts` (id, ad, soyad, email, note), `phones` (id, contact_id, label, number, sort), `groups` (id, name), `contact_groups` (contact_id, group_id) — m:n. _Not: domain'de grup şu an string; API'de normalize tablo, mapper çevirir._

**Üretim:** OpenAPI → web `orval` (TanStack Query hooks), mobil `openapi-gen` (Dart client). Contract-first.

---

## 6. TASARIM SPESİFİKASYONU — BİREBİR  _(kabul kriteri · D8)_

> Satır referansları `design/fihrist.dc.html` içindir.

### 6.1 Tipografi & Fontlar
- **Playfair Display** (600–900) — display başlıklar (`fihrist` logo, büyük harf, sayfa başlığı).
- **EB Garamond** (400–600, italik dahil) — gövde, etiket, sayılar, meta.
- **Caveat** (500–700) — el yazısı: kişi adları (liste & detay), form ad/soyad/not input'ları, arama input'u.
- Türkçe karakterler net render edilmeli.

### 6.2 Tema Token'ları (CSS değişkenleri — `theme()` metodu satır 418–428; `covers` 420–426)
Gündüz/Gece + 4 kapak rengi kombinasyonu. **Tam token tablosu `theme()` metodundan birebir alınır:**
- Kapaklar (`covers`): **Cognac** (varsayılan), **Bordo**, **Lacivert**, **Yosun** — her biri `l/d/e` (leather/leatherD/leatherE) + `rib/ribD` (ribbon).
- ⚠️ **cover ≠ theme (bkz. D10):** Tasarımda `theme` (gündüz/gece) hem preview prop'u hem **in-app `toggleTheme` düğmesi** var. `cover` ise YALNIZ preview prop'u (`this.props.cover`, satır 426) — **in-app kapak değiştirici YOK**. v1'de cover = config varsayılanı (Cognac); kapak seçici eklemek tasarım-ötesi kapsamdır (D10).
- Değişkenler: `--leather --leatherD --leatherE --ribbon --ribbonD --wood --paper --paper2 --cardBg --rule --margin --ink --inkSoft --gold --gold1 --gold2 --danger`.
- Gece modu (`night`): kâğıt/mürekkep/altın tonları değişir; `--wood` farklı radyal gradyan; gölgeler derinleşir.
- `lampIcon`: gündüz `☀` / gece `☾`.
- **Palet (grup renkleri)** `PALETTE` (satır ~360): `#a8584f #7d8a52 #b58a32 #5f728f #8a5f87 #4f8a82 #a86f3c #6b6f8a` — grup index'ine göre döngüsel.

### 6.3 Düzen (Layout) — `renderVals()` stil objeleri (satır 667–681)
- **desk**: tam ekran, ortalanmış, `--wood` zemin. Geniş: padding 34px; dar: 0.
- **book**: deri gradyan, geniş = `min(1060px, 100vw-68px)` × `min(700px, 92vh)`, köşe `7px 11px 11px 7px`; dar = tam ekran, köşesiz. Gilded fore-edge (sağ kenar altın şerit) + bookmark ribbon (sağ üst kurdele, clip-path).
- **pagesWrap**: iki sayfa konteyneri, iç gölge.
- **leftPage** (yalnız geniş, `flex 0 0 40%`): logo + arama + grup ribbon'ları + büyük harf kimliği + "Yeni kayıt"/"Gruplar" eylemleri + sağ üst tema düğmesi.
- **rightPage** (`flex 1`): dar modda kompakt header (logo+Yeni+tema, arama, yatay grup çipleri); her modda sayfa başlığı (büyük harf + alt metin); içerik alanı.
- **turnWrap**: sayfa çevirme animasyonu — `turning` iken `rotateY(-34deg)` + opacity .12, geçiş .18s. `perspective:1700px`.

### 6.4 Responsive kırılım — **820px** (satır ~340, ResizeObserver)
- `isWide = deskWidth >= 820`. `ResizeObserver` ile canlı.
- Geniş: sol sayfa görünür (`sc-if isWide`), iki-sayfa açılım.
- Dar: sol sayfa gizli; kompakt header (`sc-if isNarrow`) görünür.

### 6.5 Türkçe Sıralama & Büyük Harf (satır ~344–352) — **kritik, birebir**
- `TR = 'ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ'` (Türkçe alfabe sırası; Q/W/X yok).
- `trUpper`: `i → İ`, `ı → I`, diğerleri `toLocaleUpperCase('tr')`.
- `cmp(a,b)`: TR dizinine göre karakter karşılaştırma; ada göre, eşitse soyada göre sıralama.
- `letterOf(c)`: adın ilk harfi (trUpper); `initials(c)`: ad+soyad baş harfleri.

### 6.6 Durum Makinesi (state) & Modlar
- `state`: `mode('contacts'|'groups')`, `theme`, `query`, `activeGroup('Tümü'|grup)`, `activeLetter`, `turning`, `selectedId`, `draft`, `draftErrors`, `toast`, `confirm`, `groupDialog`, `isWide`, `groups`, `contacts`.
- **rightMode** türetilir (satır 556): `mode==='groups'` → `groups`; değilse `query` varsa → `search`; yoksa → `letter`.
- `byGroup()`: `activeGroup==='Tümü'` → tüm kişiler; değilse gruba göre filtre.
- `goLetter(L)`: `turning=true` → 175ms sonra `activeLetter=L`, arama temizlenir, mod `contacts`, scroll sıfır.
- `setGroup(g)`: aktif grup + arama temizle + ilk dolu harfe git.

### 6.7 İçerik Modları (sağ sayfa)
- **LETTER MODE**: `activeLetter`'daki kişiler, dotted-leader satırlar (ad … etiket+telefon), sol kenar margin çizgisi. Boşsa "bu sayfa boş".
- **SEARCH MODE**: arama **aktif grup içinde** yapılır (`inGroup.filter` — grup ∩ arama kesişimi, satır 607); `ad+soyad` (lowercase) **veya** telefon rakamları (`\D` temizlenmiş) eşleşmesi; harfe göre bölümlenmiş; boşsa `⌕ "{query}" için kayıt yok`.
- **GROUPS MODE**: grup kartları (renk şeridi + ad + "N kayıt" + "Adı değiştir" + "Sil") + "+ Yeni grup".

### 6.8 Thumb Index (A-Z) — satır 558–574
- `TR`'nin 29 harfi sağ kenarda dikey sekme. İlk 6 (A B C Ç D E) `gild=true` (altın, uniform `flex 2.2`); diğerleri `flex 1`, `minHeight` 30/15.
- Aktif harf: altın gradyan + `translateX(-5px)` + gölge. Dolu harf: cardBg. Boş harf: dashed kenar, opacity .6.
- `showThumb`: gruplar modunda gizli.

### 6.9 Overlay'ler (5 adet) — birebir
1. **Detay "fiş" kartı** (satır ~205): seal (baş harf daire) + ad, grup rozetleri, Telefon listesi (her satır: etiket+numara + **Ara** [toast "Aranıyor: …"] + **Kopyala** [clipboard+toast]), E-posta (Kopyala), Not, alt: **Düzenle** / **Sil**. `rotate(-1.2deg)` + `fih-pop` animasyon, üstte kırmızı kesikli şerit.
2. **Form kartı** (ekle/düzenle): Ad* (hata → kırmızı border + inline metin), Soyad, Telefonlar (dinamik: select `cep/ev/iş` + numara + sil [>1 ise], "+ Telefon ekle"), E-posta, Not (textarea), Gruplar (çoklu seçim çipleri). Alt: İptal / Kaydet. Başlık: "Yeni kayıt" / "Düzenle".
3. **Confirm**: başlık + gövde + Vazgeç / aksiyon (danger ise kırmızı). Kayıt sil + grup sil için.
4. **Group dialog**: "Yeni grup" / "Yeniden adlandır" + input + Vazgeç / Kaydet.
5. **Toast**: alt-orta, `fih-slip` animasyon, opsiyonel aksiyon (örn. "Geri al"); 3600ms sonra kapanır.

### 6.10 Davranışlar (handlers — birebir)
- **Sil + Geri al**: `doDelete` kişiyi çıkarır, toast "Kayıt silindi" + "Geri al" → aynı index'e geri ekler.
- **Grup yeniden adlandır**: `groups` + tüm kişilerin `groups` referansları + `activeGroup` güncellenir.
- **Grup sil**: gruptan kişiler çıkarılır (kişi silinmez), `activeGroup` 'Tümü'ye düşer.
- **Kopyala**: `navigator.clipboard.writeText` (web) / platform clipboard (Flutter) + toast.
- **Kaydet (yeni)**: id = max+1, listeye ekle, o kişinin harfine git, detay aç, toast "Kayıt eklendi". **Kaydet (düzenle)**: güncelle, toast "Kaydedildi".

### 6.11 Animasyonlar (CSS keyframes — `<helmet>`)
- `fih-pop` (kart açılış, rotate -1.2deg), `fih-slip` (toast), `fih-fade` (overlay backdrop). Scrollbar gizli (`.fih-scroll`).

---

## 7. Faz Checklist  _(sıradaki iş = ilk `[ ]`)_

> Durum işaretleri: `[ ]` yapılmadı · `[~]` devam ediyor · `[x]` bitti.

### FAZ 0 — Plan & Scaffold
- [x] Tasarım Claude Design'dan içe aktarıldı, `design/fihrist.dc.html` kaydedildi
- [x] PLAN.md yazıldı (bu dosya)
- [x] Monorepo iskeleti: kök `package.json` (pnpm workspace) + `apps/` `packages/` klasörleri
- [x] Ortak araçlar: TypeScript config (`tsconfig.base.json` strict), lint/format (**Biome** seçildi)

### FAZ 1 — Contracts & Domain (paylaşılan sözleşme)
- [x] `packages/contracts`: OpenAPI spec (§5 endpoint'ler + şemalar) — **code-first** apps/api'den üretildi (`openapi.json`, 8 endpoint + 8 şema)
- [x] Domain entity'leri (`Contact`/`Phone`/`Group`) + TR sıralama/doğrulama kuralları (§4, §6.5) — referans implementasyon **apps/web/src/domain'de** yapıldı (contracts ile paylaşıma çıkarılacak)
- [x] Client üretimi pipeline'ı: **orval** (`apps/web/orval.config.ts` → `gen:api`) openapi.json'dan web fetch client + model'leri üretir (`apps/web/src/infrastructure/generated/`, git-tracked, biome-ignore). `ApiRepository` üretilen **model tiplerini** kullanır (drift-tespiti); fetch elle kalır (port-adapter + grup ad→id orkestrasyonu). _Client'lar web-local (D5 "contracts=spec evi; app'ler client'ını ondan üretir" okuması); mobil openapi-gen iptal._

### FAZ 2 — apps/web (TanStack Router + Vite + Tailwind v4 · D5'ten sapma) · **birebir tasarım** ✅
- [x] Scaffold + Tailwind v4 + 3 font (Playfair/EB Garamond/Caveat — @fontsource self-host)
- [x] Tema sistemi: CSS değişkenleri + gündüz/gece + kapak enum'u (§6.2; cover = `?cover=`/env/Cognac, D10)
- [x] Düzen: desk/book/pages/left/right + responsive 820px (§6.3, §6.4)
- [x] Domain/application/infrastructure (`LocalRepository` localStorage + 27 seed) + `ApiRepository` (flag kapalı, REPO_MODE factory)
- [x] Letter/Search/Groups modları + thumb index (§6.7, §6.8)
- [x] 5 overlay (§6.9) + davranışlar (§6.10) + animasyonlar (§6.11)
- [x] §9 kabul kriterleri ✅ (Playwright 13/13 davranış; görsel §6 + kullanıcı)

### FAZ 3 — apps/api (NestJS + Drizzle + Postgres/Neon) ✅
- [x] Scaffold + Drizzle şema (§5: contacts/phones/groups/contact_groups m:n) + **Docker PG** (pg driver, tek DATABASE_URL → Neon-ready; A3 migrasyonlar)
- [x] Contracts'ı uygulayan controller/service/repository (Clean Arch) + mapper (grup adı↔id) + `openapi.json`
- [x] Çalışır + seed (27); **HTTP e2e 11/11** (CRUD + rename-propagasyon + delete-koruma); web api-modu **okuma-yolu** smoke ✅ — _yazma-swap (flag açık tam senaryo) → FAZ 5 (sunucu serial-id'leri snapshot port'unu bozar)_

### FAZ 4 — apps/mobile (Flutter) · ❌ **İPTAL** (kullanıcı kararı 2026-06-20: mobil gerek yok)
> Mobil yüzey kapsamdan çıkarıldı; FAZ 5 numarası korundu (gap kasıtlı).

### FAZ 5 — Entegrasyon & Cila ✅
- [x] `REPO_MODE` write-swap: web api-modu **yazma** (granüler port + server-id uzlaştırma + await-then-apply); local-modu birebir korundu (14/14 e2e regresyon)
- [x] Görünmez a11y (aria-label + klavye Enter/Space + Escape + autofocus) + loading/error/retry durumları — _görsel ≥44px/AA D8 birebir'i bozacağından YAPILMADI (kullanıcı kararı)_
- [x] README güncellendi; sürüm `v0.1.0` (web+api v1)

---

## 8. Bileşen + Özellik Envanteri  _(birebir kapsam takibi)_

> `Web`/`Mobil` hücreleri o yüzeydeki durumu gösterir: `⬜` yapılmadı · `🔨` devam · `✅` bitti. Kapsam = tasarımdaki HER parça.

> **Mobil sütunu İPTAL** (mobil kaldırıldı 2026-06-20). Web tüm satırlar ✅.

| Alan | Bileşen / Özellik | Web | ~~Mobil~~ |
|---|---|---|---|
| Tema | Gündüz/Gece toggle | ✅ | ⬜ |
| Tema | Kapak token desteği (4 kapak; config varsayılan Cognac, seçici YOK — D10) | ✅ | ⬜ |
| Tema | Token tablosu (§6.2) birebir | ✅ | ⬜ |
| Düzen | desk/book/fore-edge/ribbon | ✅ | ⬜ |
| Düzen | Sol sayfa (geniş) | ✅ | ⬜ |
| Düzen | Sağ sayfa + kompakt header (dar) | ✅ | ⬜ |
| Düzen | 820px responsive kırılım | ✅ | ⬜ |
| Düzen | Sayfa çevirme animasyonu (turnWrap) | ✅ | ⬜ |
| Çekirdek | TR sıralama + trUpper (§6.5) | ✅ | ⬜ |
| Liste | Letter mode + dotted-leader satır | ✅ | ⬜ |
| Liste | Thumb index A-Z (29 sekme, gild) | ✅ | ⬜ |
| Arama | Search mode (ad + telefon rakamı) | ✅ | ⬜ |
| Gruplar | Grup filtre ribbon/çip | ✅ | ⬜ |
| Gruplar | Groups mode kartları + CRUD | ✅ | ⬜ |
| Overlay | Detay "fiş" kartı + Ara/Kopyala | ✅ | ⬜ |
| Overlay | Form (ekle/düzenle) + dinamik telefon | ✅ | ⬜ |
| Overlay | Form doğrulama (Ad zorunlu) | ✅ | ⬜ |
| Overlay | Confirm diyaloğu | ✅ | ⬜ |
| Overlay | Group diyaloğu (yeni/rename) | ✅ | ⬜ |
| Overlay | Toast + Geri al | ✅ | ⬜ |
| Veri | LocalRepository + seed (27 kişi) | ✅ | ⬜ |
| Veri | ApiRepository (flag kapalı) | ✅ | ⬜ |
| Anim | fih-pop / fih-slip / fih-fade | ✅ | ⬜ |

---

## 9. Kabul Kriterleri (1:1 doğrulama)

Bir yüzey "bitti" sayılır ancak şunların **hepsi** doğrulanırsa:
1. **TR sıralama**: `ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ` sırası; "İlknur" İ bölümünde, "Çağla" Ç bölümünde.
2. **820px kırılımı**: < 820 tek sayfa + kompakt header; ≥ 820 iki sayfa açılım.
3. **Gündüz/Gece in-app toggle** çalışır; **kapak** config'ten gelen 4 değerin her biriyle (× 2 tema = 8 kombinasyon) doğru token'larla render olur (cover seçici beklenmez — D10).
4. **5 overlay** açılır/kapanır, animasyonlu, backdrop tıklayınca kapanır (form/detay).
5. **Thumb index**: 29 harf; harfe dokun → o bölüme git; boş harf görsel olarak ayrışır.
6. **Arama**: ad **veya** telefon rakamı eşleşir; aktif grup içinde aranır (grup ∩ arama); harf-bölümlü sonuç; boş durum mesajı.
7. **Grup CRUD**: ekle/rename (referanslar güncellenir)/sil (kişiler korunur, gruptan çıkar).
8. **Sil + Geri al**: kişi silinir, toast'tan geri-al aynı pozisyona ekler.
9. **Form doğrulama**: boş Ad → "Ad alanı zorunludur." + kayıt engellenir; boş telefon satırları elenir.
10. **Local-first**: backend kapalıyken uygulama tam çalışır; sayfa yenilenince veri korunur (localStorage / local DB).
11. **Seed**: ilk açılışta 27 kişi + 3 grup (Aile/İş/Arkadaş) yüklü.

---

## 10. Açık Sorular / Riskler

- **R1 — DSL→framework portu**: `design/fihrist.dc.html` Claude Design `DCLogic` DSL'i; web React'e, mobil Flutter'a manuel/semantik port. Görsel birebirlik manuel doğrulama gerektirir (§9).
- **R2 — Grup modeli**: domain'de düz string, API'de normalize m:n tablo. Mapper katmanı net olmalı (rename/delete referans tutarlılığı).
- **R3 — D3 belirsizliği**: kullanıcı v1'i doğrudan API'ye bağlamak isterse D2/D3 revize edilir; şu an local-first varsayılan.
- **R4 — Faz 4 git ön-koşulu**: mobil/otonom akış öncesi repo + install.sh zorunlu (bkz. FAZ 4 notu).
