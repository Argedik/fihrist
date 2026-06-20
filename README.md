# fihrist — Divan Projesi

Divan otonom geliştirme sistemi tarafından yönetilen proje (oluşturuldu: 2026-06-16).

- **apps/api** — NestJS + Drizzle + Postgres (Clean Arch) · ✅ v1 çalışır
  - `pg` sürücüsü + tek `DATABASE_URL` → **Docker PG (dev) / Neon (prod)**; Neon-özel driver yok (PLAN.md A1).
- **apps/web** — TanStack Router + Vite + React + TS + Tailwind v4 (SPA, Clean Arch) · ✅ v1 çalışır
  - D5 "TanStack Start" tan saptı: app local-first/localStorage/tek-ekran → SSR çelişir; SPA alt kümesi seçildi (bkz. PLAN.md K1).
- **packages/contracts** — `openapi.json` (apps/api'den code-first); web client'ı **orval** ile bundan üretilir · ✅ tam
- **local_docs/** — task takibi (K5)

Auth: **no** · Mimari: Clean Architecture (K4).

## apps/web çalıştırma

```bash
pnpm install
pnpm --filter web dev        # http://localhost:5173 (local-first; 27 kişi seed)
pnpm --filter web build      # tsc + vite
pnpm --filter web test:e2e   # Playwright davranış testleri (14)
pnpm --filter web gen:api    # orval: openapi.json → generated/ (client + tipler)
pnpm lint                    # Biome
```

> Sözleşme değişince: `pnpm --filter api openapi` (openapi.json yenile) → `pnpm --filter web gen:api` (client/tip yenile) → tip uyumsuzluğu `ApiRepository`'de derleme hatası verir (drift-tespiti). `generated/` git-tracked; ELLE düzenlenmez.

v1 local-first: veri tarayıcıda localStorage'da. Backend kapalı çalışır (`REPO_MODE=local`). Kapak: `?cover=Bordo|Lacivert|Yosun` (varsayılan Cognac).

## apps/api çalıştırma

```bash
pnpm --filter api db:up        # Docker Postgres 16 (host :5433)
pnpm --filter api db:migrate   # drizzle migrasyonları
pnpm --filter api db:seed      # 27 kişi + 3 grup
pnpm --filter api start        # API http://localhost:3100 (Swagger: /api-docs)
pnpm --filter api test:e2e     # HTTP e2e (11, Docker PG'ye karşı)
pnpm --filter api openapi      # packages/contracts/openapi.json üret
```

`.env` (örnek `.env.example`): `DATABASE_URL` (Docker `:5433` / prod Neon **pooled**), `PORT=3100`, `CORS_ORIGIN`.

### Web'i API'ye bağlama (okuma + yazma, FAZ 5)

```bash
VITE_REPO_MODE=api VITE_API_URL=http://localhost:3100 pnpm --filter web dev
```

api-modu **tam CRUD** (FAZ 5 write-swap): web değişiklikleri API'ye (Postgres) yazılır; reload sonrası kalıcı. `REPO_MODE=local` (varsayılan) = localStorage. Aynı use-case'ler/UI, adapter farkı (D3).

---

## Deploy (prod)

**Render (web+api) + Neon Postgres** — `render.yaml` Blueprint + adım-adım **[DEPLOY.md](DEPLOY.md)**. Prod'da paylaşılan-secret kapısı (`x-api-key`); migrate build'de koşar; prod boş başlar.

---

Sürüm: **v0.1.1** (web + api + contracts/orval). Mobil İPTAL (2026-06-20). Deploy config hazır → konsol adımları DEPLOY.md.
