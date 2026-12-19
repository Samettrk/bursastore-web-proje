<script setup lang="ts">
import { reactive, ref, watch } from 'vue'
definePageMeta({layout:'account',middleware:'auth'})
usePageMeta('Üyelik Bilgilerim', 'BursaStore eğitim hesabı.')
const auth = useAuthStore(), ui = useUiStore()
const form = reactive({firstName:'',lastName:'',phone:'',birthDate:'',email:false,sms:false})
const pw = reactive({current:'',next:'',repeat:''})
const removing = ref(false), removalPassword = ref(''), failure = ref(''), saving = ref(false)
watch(() => auth.profile, value => {
  if (value) Object.assign(form,{firstName:value.firstName,lastName:value.lastName,phone:value.phone,birthDate:value.birthDate,email:value.permissions.email,sms:value.permissions.sms})
}, {immediate:true})
async function save() {
  if (!auth.profile || saving.value) return
  if (form.firstName.trim().length < 2 || form.lastName.trim().length < 2 || (form.phone && !validPhone(form.phone))) { failure.value = 'Ad, soyad ve telefon bilgilerini kontrol edin.'; return }
  failure.value = ''
  saving.value = true
  try {
    const saved = await auth.updateProfile({
      firstName: form.firstName.trim(), lastName: form.lastName.trim(), phone: form.phone,
      birthDate: form.birthDate, permissions: { email: form.email, sms: form.sms }
    })
    if (saved) ui.notify('Profil güncellendi.')
    else failure.value = 'Profil kaydedilemedi. Tekrar deneyin.'
  } finally { saving.value = false }
}
async function password() {
  failure.value = ''
  if (pw.next.length < 8 || pw.next !== pw.repeat) { failure.value = 'Yeni şifre en az 8 karakter olmalı ve tekrarıyla eşleşmeli.'; return }
  try { await auth.password(pw.current,pw.next); Object.assign(pw,{current:'',next:'',repeat:''}); ui.notify('Şifre değiştirildi.') }
  catch { failure.value = 'Mevcut şifre doğrulanamadı.' }
}
async function remove() {
  if (!removalPassword.value) { failure.value = 'Şifrenizi yazın.'; return }
  try { await auth.deleteAccount(removalPassword.value); await navigateTo('/') } catch { failure.value = 'Hesap silinemedi. Şifrenizi kontrol edin.' }
}
</script>
<template>
  <AccountFrame title="Üyelik Bilgilerim">
    <p v-if="failure" class="field-error" role="alert">{{ failure }}</p>
    <form class="sheet form-stack" novalidate @submit.prevent="save">
      <FormField id="profile-first" label="Ad"><BaseInput id="profile-first" v-model="form.firstName" /></FormField>
      <FormField id="profile-last" label="Soyad"><BaseInput id="profile-last" v-model="form.lastName" /></FormField>
      <FormField id="profile-email" label="E-posta"><BaseInput id="profile-email" :model-value="auth.profile?.email" readonly /></FormField>
      <FormField id="profile-tel" label="Telefon"><BaseInput id="profile-tel" v-model="form.phone" type="tel" /></FormField>
      <FormField id="profile-birth" label="Doğum Tarihi"><BaseInput id="profile-birth" v-model="form.birthDate" type="date" /></FormField>
      <BaseCheckbox v-model="form.email">E-posta bildirim izni</BaseCheckbox><BaseCheckbox v-model="form.sms">SMS bildirim izni</BaseCheckbox>
      <BaseButton type="submit" :loading="saving">Bilgileri Kaydet</BaseButton>
    </form>
    <form class="sheet form-stack" novalidate @submit.prevent="password">
      <h2>Şifre Değiştir</h2><FormField id="pw-current" label="Mevcut Şifre"><BaseInput id="pw-current" v-model="pw.current" type="password" autocomplete="current-password" /></FormField>
      <FormField id="pw-next" label="Yeni Şifre"><BaseInput id="pw-next" v-model="pw.next" type="password" autocomplete="new-password" /></FormField>
      <FormField id="pw-repeat" label="Yeni Şifre Tekrar"><BaseInput id="pw-repeat" v-model="pw.repeat" type="password" autocomplete="new-password" /></FormField>
      <BaseButton type="submit">Şifreyi Değiştir</BaseButton>
    </form>
    <BaseButton variant="danger" @click="removing = true; failure = ''">Hesabımı Sil</BaseButton>
    <ShopDialog v-if="removing" title="Hesabı Sil" @close="removing = false; failure = ''">
      <form class="form-stack" @submit.prevent="remove">
        <p>Hesap ve kayıtları kalıcı olarak silinecek.</p>
        <FormField id="delete-password" label="Mevcut Şifre" :error="failure"><BaseInput id="delete-password" v-model="removalPassword" type="password" autocomplete="current-password" /></FormField>
        <BaseButton type="submit" variant="danger">Silmeyi Onayla</BaseButton>
      </form>
    </ShopDialog>
  </AccountFrame>
</template>
