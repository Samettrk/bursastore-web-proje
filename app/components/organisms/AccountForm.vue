<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
const props = withDefaults(defineProps<{ mode: 'login' | 'register' | 'reset'; prefix?: string }>(),{prefix:'auth'})
const emit = defineEmits<{ success: [] }>()
const auth = useAuthStore(), ui = useUiStore()
const fields = reactive({ email:'', password:'', confirm:'', terms:false, firstName:'', lastName:'' })
const { errors, validate } = useFormValidation(fields)
const busy = ref(false), result = ref(''), failure = ref('')
const fieldId = (name: string) => props.prefix + '-' + name
const label = computed(() => ({login:'Giriş Yap',register:'Üye Ol',reset:'Sıfırlama Bağlantısı İste'})[props.mode])

async function submit(demo = false) {
  if (busy.value) return
  const emailRule = () => validEmail(fields.email) ? '' : 'Geçerli bir e-posta yazın.'
  const passwordRule = () => fields.password.length >= 8 ? '' : 'Şifre en az 8 karakter olmalı.'
  if (!demo && !validate({
    email: emailRule,
    ...(props.mode === 'reset' ? {} : { password:passwordRule }),
    ...(props.mode === 'register' ? {
      confirm: () => fields.password === fields.confirm ? '' : 'Şifreler eşleşmiyor.',
      firstName: () => fields.firstName.trim().length >= 2 ? '' : 'Adınızı yazın.',
      lastName: () => fields.lastName.trim().length >= 2 ? '' : 'Soyadınızı yazın.',
      terms: () => fields.terms ? '' : 'Üyelik koşullarını onaylayın.'
    } : {})
  })) return
  failure.value = ''; result.value = ''; busy.value = true
  try {
    if (demo) await auth.loginDemo()
    else if (props.mode === 'reset') {
      await auth.reset(fields.email.trim())
      result.value = auth.mode === 'local' ? 'Demo sıfırlama talebi alındı.' : 'Bir hesap varsa sıfırlama bağlantısı gönderildi.'
      return
    } else if (props.mode === 'register') {
      await auth.register({ ...fields, firstName:fields.firstName.trim(), lastName:fields.lastName.trim() })
    } else await auth.login(fields)
    ui.notify(demo ? 'Demo kullanıcı ile giriş yapıldı.' : 'Oturum açıldı.')
    emit('success')
  } catch {
    failure.value = props.mode === 'register' ? 'Kayıt tamamlanamadı. E-posta kayıtlı olabilir.' : props.mode === 'reset' ? 'Talep gönderilemedi.' : 'Giriş tamamlanamadı. Bilgilerinizi kontrol edin.'
  } finally { busy.value = false }
}
</script>
<template>
  <form class="form-stack" novalidate @submit.prevent="submit()">
    <template v-if="mode === 'register'">
      <FormField :id="fieldId('first-name')" label="Ad" :error="errors.firstName"><BaseInput :id="fieldId('first-name')" v-model="fields.firstName" autocomplete="given-name" /></FormField>
      <FormField :id="fieldId('last-name')" label="Soyad" :error="errors.lastName"><BaseInput :id="fieldId('last-name')" v-model="fields.lastName" autocomplete="family-name" /></FormField>
    </template>
    <FormField :id="fieldId('email')" label="E-posta" :error="errors.email"><template #default="{errorId}"><BaseInput :id="fieldId('email')" v-model="fields.email" type="email" autocomplete="email" :invalid="!!errors.email" :describedby="errorId" /></template></FormField>
    <FormField v-if="mode !== 'reset'" :id="fieldId('password')" label="Şifre" :error="errors.password"><BaseInput :id="fieldId('password')" v-model="fields.password" type="password" :autocomplete="mode === 'register' ? 'new-password' : 'current-password'" /></FormField>
    <template v-if="mode === 'register'">
      <FormField :id="fieldId('confirm')" label="Şifre Tekrar" :error="errors.confirm"><BaseInput :id="fieldId('confirm')" v-model="fields.confirm" type="password" autocomplete="new-password" /></FormField>
      <BaseCheckbox v-model="fields.terms">Üyelik koşullarını kabul ediyorum.</BaseCheckbox>
      <BaseLink to="/uyelik-sozlesmesi">Üyelik koşulları</BaseLink>
      <p v-if="errors.terms" class="field-error" role="alert">{{ errors.terms }}</p>
    </template>
    <p v-if="failure" class="field-error" role="alert">{{ failure }}</p>
    <p v-if="result" role="status">{{ result }}</p>
    <BaseButton type="submit" :loading="busy">{{ label }}</BaseButton>
    <template v-if="mode === 'login'">
      <BaseButton variant="secondary" :disabled="busy || auth.mode === 'cloud'" @click="submit(true)">Demo Kullanıcı ile Giriş</BaseButton>
      <div class="between"><BaseLink to="/sifremi-unuttum">Şifremi Unuttum</BaseLink><BaseLink to="/uye-ol">Üye Ol</BaseLink></div>
    </template>
    <BaseLink v-else to="/giris">Girişe Dön</BaseLink>
  </form>
</template>
