<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
usePageMeta('Bize Ulaşın','Eğitim amaçlı iletişim formu ve yardım bağlantıları.')
const form = reactive({name:'',email:'',subject:'',body:''})
const {errors,validate} = useFormValidation(form)
const sent = ref(false)
const route = useRoute()
onMounted(() => {
  const { urun, ad, beden } = route.query
  if (typeof urun !== 'string' || !/^\d{1,10}$/.test(urun) || typeof ad !== 'string' || !ad.trim()) return
  const itemSize = typeof beden === 'string' && beden.trim() ? ` · Beden ${beden.slice(0,24)}` : ''
  form.subject = 'order'
  form.body = `${ad.slice(0,120)} (ürün no ${urun})${itemSize} için örnek sipariş bilgisi istiyorum.`
})
function send() {
  sent.value = false
  if (!validate({name:()=>form.name.trim().length >= 3?'':'Adınızı yazın.',email:()=>validEmail(form.email)?'':'Geçerli bir e-posta yazın.',subject:()=>form.subject?'':'Konu seçin.',body:()=>form.body.trim().length >= 10?'':'En az 10 karakter yazın.'})) return
  sent.value = true
  Object.assign(form,{name:'',email:'',subject:'',body:''})
}
</script>
<template>
  <div class="container container--narrow page-shell flow">
    <BreadcrumbTrail :items="[{label:'Bize Ulaşın'}]" /><h1>Bize Ulaşın</h1>
    <div class="split">
      <form class="form-stack sheet" novalidate @submit.prevent="send">
        <FormField id="contact-name" label="Ad Soyad" :error="errors.name"><BaseInput id="contact-name" v-model="form.name" /></FormField>
        <FormField id="contact-email" label="E-posta" :error="errors.email"><BaseInput id="contact-email" v-model="form.email" type="email" /></FormField>
        <FormField id="contact-subject" label="Konu" :error="errors.subject"><BaseSelect id="contact-subject" v-model="form.subject" placeholder="Konu seçin" :options="[{value:'order',label:'Sipariş'},{value:'product',label:'Ürün'},{value:'other',label:'Diğer'}]" /></FormField>
        <FormField id="contact-body" label="Mesajınız" :error="errors.body"><BaseTextarea id="contact-body" v-model="form.body" :maxlength="600" /></FormField>
        <BaseButton type="submit">Gönder</BaseButton><p v-if="sent" role="status">Demo mesajınız alındı.</p>
      </form>
      <aside class="sheet flow"><h2>Yardım</h2><BaseLink to="/sik-sorulan-sorular">Sık Sorulan Sorular</BaseLink><BaseLink to="/magazalarimiz">Mağazalarımız</BaseLink><BaseLink to="/kargom-nerede">Kargom Nerede?</BaseLink></aside>
    </div>
  </div>
</template>
