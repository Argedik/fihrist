import { expect, test } from '@playwright/test'

// §9 kabul kriterleri — davranışsal doğrulama. Her test izole context (temiz localStorage → taze seed).

test.beforeEach(async ({ page }) => {
  await page.goto('/')
  await expect(page.getByText('Ahmet Yılmaz')).toBeVisible() // hydrate tamam
})

test('seed: 27 kişi + 3 grup yüklü (§9.11)', async ({ page }) => {
  await expect(page.getByRole('button', { name: /^Tümü/ })).toContainText('27')
  await expect(page.getByRole('button', { name: /^Aile/ })).toBeVisible()
  await expect(page.getByRole('button', { name: /^İş/ })).toBeVisible()
  await expect(page.getByRole('button', { name: /^Arkadaş/ })).toBeVisible()
})

test('TR sıralama: İlknur İ, Çağla Ç bölümünde (§9.1)', async ({ page }) => {
  await page.getByTestId('thumb-İ').click()
  await expect(page.getByText('İlknur Aydın')).toBeVisible()
  await page.getByTestId('thumb-Ç').click()
  await expect(page.getByText('Çağla Şahin')).toBeVisible()
})

test('thumb index: harfe git (§9.5)', async ({ page }) => {
  await page.getByTestId('thumb-E').click()
  await expect(page.getByText('Elif Çelik')).toBeVisible()
  await expect(page.getByText('Ebru Acar')).toBeVisible()
  await expect(page.getByText('Emre Çetin')).toBeVisible()
})

test('arama: ad veya telefon + boş durum (§9.6)', async ({ page }) => {
  const search = page.getByPlaceholder(/ad veya telefon/)
  await search.fill('elif')
  await expect(page.getByText('Elif Çelik')).toBeVisible()
  await search.fill('0532') // Ahmet (0532 214) telefon eşleşmesi
  await expect(page.getByText('Ahmet Yılmaz')).toBeVisible()
  await search.fill('zzzzz')
  await expect(page.getByText('için kayıt yok')).toBeVisible()
})

test('arama aktif grup içinde (grup ∩ arama) (§9.6)', async ({ page }) => {
  await page.getByRole('button', { name: /^İş/ }).click() // aktif grup = İş
  await page.getByPlaceholder(/ad veya telefon/).fill('a')
  // Ahmet (Aile) İş'te olmadığından çıkmamalı; Ayşe (İş) çıkmalı
  await expect(page.getByText('Ayşe Demir')).toBeVisible()
  await expect(page.getByText('Ahmet Yılmaz')).toHaveCount(0)
})

test('gündüz/gece toggle (§9.3)', async ({ page }) => {
  const btn = page.getByRole('button', { name: 'Gündüz/Gece' })
  await expect(btn).toHaveText('☀')
  await btn.click()
  await expect(btn).toHaveText('☾')
})

test('cover: ?cover=Bordo farklı leather token (§9.3)', async ({ page }) => {
  await page.goto('/?cover=Bordo')
  await expect(page.getByText('Ahmet Yılmaz')).toBeVisible()
  const leather = await page
    .getByTestId('fih-desk')
    .evaluate((el) => getComputedStyle(el).getPropertyValue('--leather').trim())
  expect(leather).toBe('#6e2b2b')
})

test('820px responsive: dar kompakt header / geniş sol sayfa (§9.2)', async ({ page }) => {
  await page.setViewportSize({ width: 600, height: 800 })
  await expect(page.getByPlaceholder('Ara: ad veya telefon')).toBeVisible()
  await page.setViewportSize({ width: 1100, height: 800 })
  await expect(page.getByPlaceholder('ad veya telefon…')).toBeVisible()
  await expect(page.getByPlaceholder('Ara: ad veya telefon')).toHaveCount(0)
})

test('form: Ad zorunlu + boş telefon elenir (§9.9)', async ({ page }) => {
  await page.getByRole('button', { name: /Yeni kayıt/ }).click()
  await page.getByRole('button', { name: 'Kaydet' }).click()
  await expect(page.getByText('Ad alanı zorunludur.')).toBeVisible()
  // Ad doldur, telefon boş bırak → kayıt, telefon elenir (Ara butonu olmamalı)
  await page.getByPlaceholder('Ad', { exact: true }).fill('Tuna Test')
  await page.getByRole('button', { name: 'Kaydet' }).click()
  await expect(page.getByText('Kayıt eklendi')).toBeVisible()
  await expect(page.getByText('Tuna Test').first()).toBeVisible()
  await expect(page.getByRole('button', { name: 'Ara' })).toHaveCount(0) // boş telefon elendi
})

test('overlay backdrop tıklayınca kapanır (§9.4)', async ({ page }) => {
  await page.getByText('Ahmet Yılmaz').click()
  await expect(page.getByTestId('detail-card')).toBeVisible()
  // kartın dışına (sol-üst köşe) tıkla → kapanır; kart stopPropagation
  await page.getByTestId('detail-backdrop').click({ position: { x: 6, y: 6 } })
  await expect(page.getByTestId('detail-card')).toHaveCount(0)
})

test('sil + geri al (§9.8)', async ({ page }) => {
  await page.getByText('Ahmet Yılmaz').click()
  await page.getByRole('button', { name: 'Sil' }).click() // detay Sil → confirm
  await page.getByTestId('confirm-ok').click()
  await expect(page.getByText('Kayıt silindi')).toBeVisible()
  await expect(page.getByText('Ahmet Yılmaz')).toHaveCount(0)
  await page.getByRole('button', { name: 'Geri al' }).click()
  await expect(page.getByText('Ahmet Yılmaz')).toBeVisible()
})

test('grup CRUD: ekle / yeniden adlandır / sil (§9.7)', async ({ page }) => {
  await page.getByRole('button', { name: 'Gruplar' }).click() // mode → groups
  await page.getByRole('button', { name: /Yeni grup/ }).click()
  await page.getByPlaceholder('Grup adı').fill('Spor')
  await page.getByRole('button', { name: 'Kaydet' }).click()
  await expect(page.getByTestId('group-card-Spor')).toBeVisible()

  await page.getByTestId('group-card-Spor').getByRole('button', { name: 'Adı değiştir' }).click()
  await page.getByPlaceholder('Grup adı').fill('Hobi')
  await page.getByRole('button', { name: 'Kaydet' }).click()
  await expect(page.getByTestId('group-card-Hobi')).toBeVisible()
  await expect(page.getByTestId('group-card-Spor')).toHaveCount(0)

  await page.getByTestId('group-card-Hobi').getByRole('button', { name: 'Sil' }).click()
  await page.getByTestId('confirm-ok').click()
  await expect(page.getByTestId('group-card-Hobi')).toHaveCount(0)
})

test('grup yeniden adlandır kişi referanslarını günceller (§9.7)', async ({ page }) => {
  await page.getByRole('button', { name: 'Gruplar' }).click()
  await page.getByTestId('group-card-Aile').getByRole('button', { name: 'Adı değiştir' }).click()
  await page.getByPlaceholder('Grup adı').fill('Ailem')
  await page.getByRole('button', { name: 'Kaydet' }).click()
  await expect(page.getByTestId('group-card-Ailem')).toBeVisible()
  // kişilere dön → Ahmet (eski Aile) detayında 'Ailem' rozeti olmalı (kişi referansı güncellendi)
  await page.getByRole('button', { name: 'Kişilere dön' }).click()
  await page.getByText('Ahmet Yılmaz').click()
  await expect(page.getByTestId('detail-card').getByText('Ailem')).toBeVisible()
})

test('local-first: reload sonrası veri korunur (§9.10)', async ({ page }) => {
  await page.getByRole('button', { name: /Yeni kayıt/ }).click()
  await page.getByPlaceholder('Ad', { exact: true }).fill('Zümrüt Kalıcı')
  await page.getByRole('button', { name: 'Kaydet' }).click()
  await expect(page.getByText('Zümrüt Kalıcı').first()).toBeVisible()
  await page.reload()
  await page.getByTestId('thumb-Z').click()
  await expect(page.getByText('Zümrüt Kalıcı')).toBeVisible()
})
