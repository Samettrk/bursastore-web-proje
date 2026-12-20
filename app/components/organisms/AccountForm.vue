<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
const props = withDefaults(defineProps<{ mode: 'login' | 'register' | 'reset'; prefix?: string }>(),{prefix:'auth'})
const emit = defineEmits<{ success: [] }>()
const auth = useAuthStore(), ui = useUiStore()
const route = useRoute()
const nextQuery = computed(() => typeof route.query.next === 'string' ? { next: safeRedirect(route.query.next) } : {})
const fields = reactive({ email:'', password:'', confirm:'', terms:false, code:'', firstName:'', lastName:'', phone:'', birthDate:'', emailOffers:false, smsOffers:false })
const { errors, validate } = useFormValidation(fields)
const demoCode = ref('')
const busy = ref(false), result = ref(''), failure = ref('')
const fieldId = (name: string) => props.prefix + '-' + name
const label = computed(() => props.mode === 'reset' && demoCode.value ? 'Şifremi Güncelle' : ({login:'Giriş Yap',register:'Üye Ol',reset:'Sıfırlama Bağlantısı İste'})[props.mode])

async function submit(demo = false) {
  if (!auth.ready || busy.value) return
  const emailRule = () => validEmail(fields.email) ? '' : 'Geçerli bir e-posta yazın.'
  const passwordRule = () => fields.password.length >= 8 ? '' : 'Şifre en az 8 karakter olmalı.'
  if (!demo && !validate({
    email: emailRule,
    ...(props.mode === 'reset' && !demoCode.value ? {} : { password:passwordRule }),
    ...(demoCode.value ? { code:() => /^\d{6}$/.test(fields.code) ? '' : 'Altı haneli kodu yazın.', confirm:() => fields.password === fields.confirm ? '' : 'Şifreler eşleşmiyor.' } : {}),
    ...(props.mode === 'register' ? {
      confirm: () => fields.password === fields.confirm ? '' : 'Şifreler eşleşmiyor.',
      firstName: () => fields.firstName.trim().length >= 2 ? '' : 'Adınızı yazın.',
      lastName: () => fields.lastName.trim().length >= 2 ? '' : 'Soyadınızı yazın.',
      phone: () => validPhone(fields.phone) ? '' : 'Geçerli bir cep telefonu yazın.',
      birthDate: () => fields.birthDate && new Date(fields.birthDate + 'T00:00:00').getTime() < new Date().setHours(0,0,0,0) ? '' : 'Bugünden önceki bir doğum tarihi seçin.',
      terms: () => fields.terms ? '' : 'Üyelik koşullarını onaylayın.'
    } : {})
  })) return
  failure.value = ''; result.value = ''; busy.value = true
  try {
    if (demo) await auth.loginDemo()
    else if (props.mode === 'reset') {
      if (demoCode.value) {
        await auth.completeReset(fields.email, fields.code, fields.password)
        demoCode.value = ''
        Object.assign(fields,{code:'',password:'',confirm:''})
        result.value = 'Şifre yenileme işlemi tamamlandı.'
      } else {
        const code = await auth.reset(fields.email.trim())
        demoCode.value = code || ''
        result.value = code ? 'Demo sıfırlama kodu hazır.' : 'Bir hesap varsa sıfırlama bağlantısı gönderildi.'
      }
      return
    } else if (props.mode === 'register') {
      await auth.register({
        email: fields.email, password: fields.password, terms: fields.terms,
        firstName: fields.firstName.trim(), lastName: fields.lastName.trim(),
        phone: fields.phone.trim(), birthDate: fields.birthDate,
        permissions: { email: fields.emailOffers, sms: fields.smsOffers }
      })
    } else await auth.login(fields)
    ui.notify(demo ? 'Demo kullanıcı ile giriş yapıldı.' : 'Oturum açıldı.')
    emit('success')
  } catch {
    failure.value = props.mode === 'register' ? 'Kayıt tamamlanamadı. E-posta kayıtlı olabilir.' : props.mode === 'reset' ? 'Talep gönderilemedi.' : 'Giriş tamamlanamadı. Bilgilerinizi kontrol edin.'
  } finally { busy.value = false }
}
</script>
<template>
  <p v-if="auth.restoreError" class="field-error" role="alert">{{ auth.restoreError }}</p>
  <nav v-if="mode !== 'reset'" class="account-options" aria-label="Üyelik işlemleri">
    <NuxtLink :to="{ path:'/giris', query:nextQuery }" :aria-current="mode === 'login' ? 'page' : undefined">Giriş Yap</NuxtLink>
    <NuxtLink :to="{ path:'/uye-ol', query:nextQuery }" :aria-current="mode === 'register' ? 'page' : undefined">Üye Ol</NuxtLink>
  </nav>
  <form class="form-stack" novalidate @submit.prevent="submit()">
    <template v-if="mode === 'register'">
      <FormField :id="fieldId('first-name')" label="Ad" :error="errors.firstName"><BaseInput :id="fieldId('first-name')" v-model="fields.firstName" autocomplete="given-name" /></FormField>
      <FormField :id="fieldId('last-name')" label="Soyad" :error="errors.lastName"><BaseInput :id="fieldId('last-name')" v-model="fields.lastName" autocomplete="family-name" /></FormField>
    </template>
    <FormField :id="fieldId('email')" label="E-posta" :error="errors.email"><template #default="{errorId}"><BaseInput :id="fieldId('email')" v-model="fields.email" :readonly="Boolean(demoCode)" type="email" autocomplete="email" :invalid="!!errors.email" :describedby="errorId" /></template></FormField>
    <template v-if="demoCode">
      <p>Demo güvenlik kodu <output data-testid="demo-code">{{ demoCode }}</output></p>
      <FormField :id="fieldId('code')" label="Güvenlik Kodu" :error="errors.code"><BaseInput :id="fieldId('code')" v-model="fields.code" inputmode="numeric" maxlength="6" /></FormField>
    </template>
    <FormField v-if="mode !== 'reset' || demoCode" :id="fieldId('password')" label="Şifre" :error="errors.password"><BaseInput :id="fieldId('password')" v-model="fields.password" type="password" :autocomplete="mode === 'register' ? 'new-password' : 'current-password'" /></FormField>
    <FormField v-if="demoCode" :id="fieldId('reset-confirm')" label="Yeni Şifre Tekrar" :error="errors.confirm"><BaseInput :id="fieldId('reset-confirm')" v-model="fields.confirm" type="password" /></FormField>
    <template v-if="mode === 'register'">
      <FormField :id="fieldId('confirm')" label="Şifre Tekrar" :error="errors.confirm"><BaseInput :id="fieldId('confirm')" v-model="fields.confirm" type="password" autocomplete="new-password" /></FormField>
      <p class="registration-note">Eğitim demosu için örnek telefon ve doğum tarihi girin.</p>
      <FormField :id="fieldId('birth-date')" label="Doğum Tarihi" :error="errors.birthDate">
        <template #default="{ errorId }"><BaseInput :id="fieldId('birth-date')" v-model="fields.birthDate" type="date" autocomplete="bday" :invalid="!!errors.birthDate" :describedby="errorId" /></template>
      </FormField>
      <FormField :id="fieldId('phone')" label="Cep Telefonu" :error="errors.phone">
        <template #default="{ errorId }"><BaseInput :id="fieldId('phone')" v-model="fields.phone" type="tel" autocomplete="tel" :maxlength="22" :invalid="!!errors.phone" :describedby="errorId" /></template>
      </FormField>
      <BaseCheckbox v-model="fields.emailOffers">Kampanyalar için e-posta tercihi</BaseCheckbox>
      <BaseCheckbox v-model="fields.smsOffers">Kampanyalar için SMS tercihi</BaseCheckbox>
      <BaseCheckbox v-model="fields.terms">Üyelik koşullarını kabul ediyorum.</BaseCheckbox>
      <div class="row"><BaseLink to="/uyelik-sozlesmesi">Üyelik koşulları</BaseLink><BaseLink to="/kvkk">Kişisel veriler</BaseLink></div>
      <p v-if="errors.terms" class="field-error" role="alert">{{ errors.terms }}</p>
    </template>
    <p v-if="failure" class="field-error" role="alert">{{ failure }}</p>
    <p v-if="result" role="status">{{ result }}</p>
    <BaseButton type="submit" :disabled="!auth.ready" :loading="busy">{{ label }}</BaseButton>
    <template v-if="mode === 'login'">
      <BaseButton variant="secondary" :disabled="!auth.ready || busy || auth.mode === 'cloud'" @click="submit(true)">Demo Kullanıcı ile Giriş</BaseButton>
      <NuxtLink :to="{ path:'/sifremi-unuttum', query:nextQuery }">Şifremi Unuttum</NuxtLink>
    </template>
    <NuxtLink v-else-if="mode === 'reset'" :to="{ path:'/giris', query:nextQuery }">Girişe Dön</NuxtLink>
  </form>
</template>
<style scoped>
.account-options { display:flex; flex-wrap:wrap; gap:8px; margin-bottom:12px; }
.account-options a { padding:8px 16px; border-radius:var(--radius-sm); }
.account-options a[aria-current] { background:#edf5ee; color:var(--color-primary); font-weight:700; }
.registration-note { color:var(--color-muted); font-size:13px; margin:0; }
</style>
