# fihrist — Divan Projesi

Divan otonom geliştirme sistemi tarafından yönetilen proje (oluşturuldu: 2026-06-16).

- **apps/api** — NestJS + Drizzle + Neon (Clean Arch) · _planlandı (FAZ 3)_
- **apps/web** — TanStack Router + Vite + React + TS + Tailwind v4 (SPA, Clean Arch) · ✅ v1 çalışır
  - D5 "TanStack Start" tan saptı: app local-first/localStorage/tek-ekran → SSR çelişir; SPA alt kümesi seçildi (bkz. PLAN.md K1).
- **apps/mobile** — Flutter (Clean Arch) · _planlandı (FAZ 4)_
- **packages/contracts** — OpenAPI + üretilen client'lar (contract-first) · _planlandı (FAZ 1)_
- **local_docs/** — task takibi (K5)

Auth: **no** · Mimari: Clean Architecture (K4).

## apps/web çalıştırma

```bash
pnpm install
pnpm --filter web dev        # http://localhost:5173 (local-first; 27 kişi seed)
pnpm --filter web build      # tsc + vite
pnpm --filter web test:e2e   # Playwright davranış testleri (13)
pnpm lint                    # Biome
```

v1 local-first: veri tarayıcıda localStorage'da. Backend kapalı çalışır (`REPO_MODE=local`). Kapak: `?cover=Bordo|Lacivert|Yosun` (varsayılan Cognac).
