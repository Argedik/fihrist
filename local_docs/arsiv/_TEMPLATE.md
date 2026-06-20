---
sid: SID-XXX
baslik: <tek satır>
tip: major | minor | patch        # versiyonlama dallanması
domain: backend|frontend|flutter|devops|security-impl
ekran: <hangi UI ekranı / null>
isi: 🧊|🟢|🟡|🟠|🔥                # tur sayacı kademesi (0/1/2/3/4+)
tur_sayaci: <int>
skill_versiyon: backend.skill@v4   # bu task'ta kullanılan skill versiyonu
retry: <int>
ilk_gecis: true|false              # review/test'ten ilk denemede geçti mi
sure_dk: <int>
model: <son model>
effort: low|med|high
durum: done | reverted
---

# SID-XXX — <başlık>

> Divan arşivi. Splitter sonraki task'ta aynı `ekran`+`domain`'i sorgular → en az retry veren skill versiyonu → hız (v1 s.69).
