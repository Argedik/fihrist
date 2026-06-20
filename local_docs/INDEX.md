# fihrist — Task İndeksi

> Divan otonom geliştirme · task takibi (K5 `local_docs/` düzeni).
> Her task `local_docs/SID-NNN/` klasöründe; aşağıdaki tablo özet.

| SID | Tip | Domain | Durum | Isı | Retry | Süre |
|---|---|---|---|---|---|---|
| SID-001 | minor | frontend | demo | 🟡 | 2 | 16dk |
| SID-002 | minor | frontend | demo | 🟡 | 2 | 15dk |
| SID-003 | minor | frontend | demo | 🟢 | 1 | 14dk |
| SID-004 | minor | frontend | demo | 🟢 | 1 | 12dk |
| SID-005 | minor | frontend | demo | 🧊 | 0 | 11dk |
| SID-006 | minor | frontend | demo | 🟢 | 1 | 10dk |

> ⚠️ Yukarıdaki 6 satır **DEMO** (Faz 3 dry-run, Q2=A) — öz-gelişim döngüsünün uçtan-uca kanıtı. `arsiv/SID-00*.md` (`durum: demo`) ile eşleşir; gerçek koşuda silinir. Gerçek task'larda Divan orchestrator (Faz C) bu tabloyu doldurur.
