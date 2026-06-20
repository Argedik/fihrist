# fihrist — Deploy (Render + Neon)

**Mimari:** web (Vite SPA, Render Static Site) + api (NestJS, Render Web Service) + DB (Neon Postgres).
`render.yaml` Blueprint her şeyi tanımlar; sen yalnız hesap + secret'ları girersin. Migrate **build'de** koşar; **prod BOŞ başlar** (seed yok).

> ⚠️ **Güvenlik:** api'de gerçek auth yok; **paylaşılan-secret header** (`x-api-key`) bot/rastgele erişimi keser ama secret web bundle'ında görünür → kararlı saldırgana karşı GERÇEK koruma değil (o login ister). Kişisel/düşük-riskli kullanım için kabul edildi.

---

## 1) Neon (prod Postgres) — hesap + DB

1. **neon.tech** → **Sign up** (GitHub/Google).
2. **Create project** → ad: `fihrist`, region: sana en yakın (örn. AWS Europe Frankfurt), Postgres: varsayılan. (DB adı genelde `neondb`.)
3. Proje panosunda **Connect** (veya **Connection Details**) panelini aç. İki string'i kopyala (ikisi de `?sslmode=require` ile bitmeli):
   - **Pooled** (host'ta `-pooler` var) → `DATABASE_URL` olacak (uygulama).
   - **Direct** ("Pooled connection" anahtarını KAPAT) → `MIGRATE_DATABASE_URL` olacak (migration).

## 2) Paylaşılan secret üret

Terminalde: `openssl rand -hex 24` → çıkan değeri sakla (API_SECRET). web + api'de AYNI olacak.

## 3) Render — Blueprint deploy

1. **render.com** → **Sign up** (GitHub).
2. **New +** → **Blueprint** → GitHub repo'yu (`Argedik/fihrist`, `main`) seç. Render `render.yaml`'ı okur → 2 servis çıkar.
3. İstenen **sync:false** env'leri doldur:
   - **fihrist-api:** `DATABASE_URL` (Neon **pooled**), `MIGRATE_DATABASE_URL` (Neon **direct**), `API_SECRET` (adım 2).
   - **fihrist-web:** `VITE_API_SECRET` = **API_SECRET ile AYNI değer**.
4. **Apply** → Render build + deploy eder. api build'i migrate'i çalıştırır → Neon tabloları oluşur. (CORS_ORIGIN / VITE_API_URL `fromService` ile otomatik bağlanır.)

## 4) Doğrula

URL'ler: `https://fihrist-api*.onrender.com` + `https://fihrist-web*.onrender.com` (Render panelinde gör; ad doluysa sonek ekler).

```bash
# api (secret'siz 401 vermeli; secret'le boş liste [])
curl -i https://fihrist-api-XXXX.onrender.com/contacts          # 401
curl -s -H "x-api-key: <API_SECRET>" https://fihrist-api-XXXX.onrender.com/contacts   # []
```
Web URL'ini aç → liste boş gelir; **bir kişi ekle → kalıcı** (reload sonrası durur).

> Free tier: api 15 dk boştan sonra uyur → ilk istek ~30-60 sn (cold start).

## 5) (Opsiyonel) Demo veri — 27 kişi

Prod boş başlar. Demo veri istersen **bir kez yerelde** (URL sohbete/git'e girmez):
```bash
DATABASE_URL='<Neon POOLED url>' pnpm --filter api db:seed
```

---

## Sorun giderme
- **CORS / "Bağlanılamadı":** `fromService` host'u çözülmediyse Render'da elle ayarla: api `CORS_ORIGIN` = web'in tam URL'i; web `VITE_API_URL` = api'nin tam URL'i → web'i **Manual Deploy** (VITE build-time gömülür).
- **401 (web):** `VITE_API_SECRET` (web) ≠ `API_SECRET` (api). Eşitle → web redeploy.
- **Sözleşme değişti:** `pnpm --filter api openapi` → `pnpm --filter web gen:api` → commit → Render auto-deploy.

## Komut akışı
`render.yaml` (Blueprint) + migrate build'de. Yeniden deploy: `main`'e push → Render otomatik. Migrate idempotent (her deploy güvenli).
