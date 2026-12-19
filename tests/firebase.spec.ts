import { test, expect } from '@playwright/test'

test('Firebase Auth ve Firestore oturumu tarayıcı yenilemesinden sonra geri yüklenir', async ({page}) => {
  test.skip(!process.env.FIREBASE_WEB_URL,'Firebase etkin web sunucusunun adresi verilmelidir.')
  const email = 'firebase-' + crypto.randomUUID().slice(0,10) + '@example.test'
  await page.goto('/uye-ol')
  await page.getByLabel('Ad',{exact:true}).fill('Deniz')
  await page.getByLabel('Soyad',{exact:true}).fill('Firebase')
  await page.getByLabel('E-posta',{exact:true}).fill(email)
  await page.getByLabel('Şifre',{exact:true}).fill('Example2026!')
  await page.getByLabel('Şifre Tekrar').fill('Example2026!')
  await page.getByLabel('Üyelik koşullarını kabul ediyorum.').check()
  await page.getByRole('button',{name:'Üye Ol',exact:true}).click()
  await expect(page.getByRole('heading',{name:'Merhaba Deniz'})).toBeVisible()
  await page.getByRole('link',{name:'Üyelik Bilgilerim'}).click()
  await page.getByLabel('Telefon',{exact:true}).fill('5550000099')
  const writes = page.waitForResponse(response => response.url().includes('Firestore/Write') && response.ok())
  await page.getByRole('button',{name:'Bilgileri Kaydet'}).click()
  await writes
  await page.reload()
  await expect(page.getByLabel('Telefon',{exact:true})).toHaveValue('5550000099')
  await page.getByRole('button',{name:'Hesabımı Sil'}).click()
  await page.getByRole('dialog').getByLabel('Mevcut Şifre').fill('Example2026!')
  await page.getByRole('button',{name:'Silmeyi Onayla'}).click()
  await expect(page).toHaveURL(/\/$/)
})
