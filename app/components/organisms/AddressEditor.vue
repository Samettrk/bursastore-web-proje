<script setup lang="ts">
import { computed, reactive, watch } from 'vue'
import type { Address } from '~/types/customer'
const props = defineProps<{ value?: Address; prefix: string; saving?: boolean }>()
const emit = defineEmits<{ save: [address: Address] }>()
const defaults: Address = { id:'',title:'',name:'',phone:'',city:'',district:'',street:'',isDefault:false }
const company = props.value?.invoice?.kind === 'company' ? props.value.invoice : undefined
const form = reactive({
  ...defaults, ...props.value, postalCode: props.value?.postalCode ?? '',
  invoiceKind: props.value?.invoice?.kind ?? 'individual',
  company: company?.company ?? '', taxOffice: company?.taxOffice ?? '', taxNumber: company?.taxNumber ?? ''
})
const { errors, validate } = useFormValidation(form)
const fieldNames = [{key:'title',label:'Adres Başlığı'},{key:'name',label:'Ad Soyad'},{key:'phone',label:'Telefon'},{key:'city',label:'İl'},{key:'district',label:'İlçe'}] as const
const invoiceFields = [{key:'company',label:'Firma Adı'},{key:'taxOffice',label:'Vergi Dairesi'},{key:'taxNumber',label:'Örnek Vergi No'}] as const
const cities = ['Bursa', 'Ankara', 'İstanbul', 'İzmir']
const districts = computed(() => form.city.trim().toLocaleLowerCase('tr') === 'bursa'
  ? ['Büyükorhan','Gemlik','Gürsu','Harmancık','İnegöl','İznik','Karacabey','Keles','Kestel','Mudanya','Mustafakemalpaşa','Nilüfer','Orhaneli','Orhangazi','Osmangazi','Yenişehir','Yıldırım']
  : [])
watch(() => form.city.trim().toLocaleLowerCase('tr'), () => { form.district = '' })
function save() {
  const validateText = (key: typeof fieldNames[number]['key'] | 'street' | 'company' | 'taxOffice', length = 2) => () => form[key].trim().length >= length ? '' : 'Bu alanı doldurun.'
  if (!validate({
    title:validateText('title'), name:validateText('name',4), phone:()=>validPhone(form.phone) ? '' : 'Geçerli cep telefonu yazın.',
    city:validateText('city'), district:validateText('district'), street:validateText('street',8),
    postalCode:()=>!form.postalCode.trim() || /^\d{5}$/.test(form.postalCode.trim()) ? '' : 'Posta kodu 5 haneli olmalı.',
    ...(form.invoiceKind === 'company' ? { company:validateText('company'), taxOffice:validateText('taxOffice'), taxNumber:()=>/^\d{10}$/.test(form.taxNumber.trim()) ? '' : '10 haneli bir örnek vergi numarası yazın.' } : {})
  })) return
  emit('save', {
    id:form.id, title:form.title.trim(), name:form.name.trim(), phone:form.phone.trim(), city:form.city.trim(), district:form.district.trim(),
    street:form.street.trim(), isDefault:form.isDefault, postalCode:form.postalCode.trim(),
    invoice: form.invoiceKind === 'company'
      ? { kind:'company', company:form.company.trim(), taxOffice:form.taxOffice.trim(), taxNumber:form.taxNumber.trim() }
      : { kind:'individual' }
  })
}
</script>
<template>
  <form class="form-stack" novalidate @submit.prevent="save">
    <FormField :id="prefix + '-country'" label="Ülke"><BaseInput :id="prefix + '-country'" model-value="Türkiye" readonly /></FormField>
    <FormField v-for="field in fieldNames" :id="prefix + '-' + field.key" :key="field.key" :label="field.label" :error="errors[field.key]">
      <template #default="{errorId}"><BaseInput :id="prefix + '-' + field.key" v-model="form[field.key]" :type="field.key === 'phone' ? 'tel' : 'text'" :list="field.key === 'city' || field.key === 'district' ? `${prefix}-${field.key}-choices` : undefined" :invalid="!!errors[field.key]" :describedby="errorId" :maxlength="60" /></template>
    </FormField>
    <datalist :id="prefix + '-city-choices'"><option v-for="city in cities" :key="city" :value="city" /></datalist>
    <datalist :id="prefix + '-district-choices'"><option v-for="district in districts" :key="district" :value="district" /></datalist>
    <FormField :id="prefix + '-street'" label="Açık Adres" :error="errors.street">
      <template #default="{errorId}"><BaseTextarea :id="prefix + '-street'" v-model="form.street" :maxlength="160" :rows="2" :invalid="!!errors.street" :describedby="errorId" /></template>
    </FormField>
    <FormField :id="prefix + '-postal-code'" label="Posta Kodu (isteğe bağlı)" :error="errors.postalCode">
      <template #default="{errorId}"><BaseInput :id="prefix + '-postal-code'" v-model="form.postalCode" inputmode="numeric" :maxlength="5" :invalid="!!errors.postalCode" :describedby="errorId" /></template>
    </FormField>
    <fieldset class="form-stack sheet">
      <legend>Fatura tipi</legend>
      <BaseRadio v-model="form.invoiceKind" :name="prefix + '-invoice'" value="individual">Bireysel</BaseRadio>
      <BaseRadio v-model="form.invoiceKind" :name="prefix + '-invoice'" value="company">Kurumsal</BaseRadio>
      <template v-if="form.invoiceKind === 'company'">
        <p>Fatura alanlarına sentetik bilgiler girin.</p>
        <FormField v-for="field in invoiceFields" :id="prefix + '-' + field.key" :key="field.key" :label="field.label" :error="errors[field.key]">
          <template #default="{errorId}"><BaseInput :id="prefix + '-' + field.key" v-model="form[field.key]" :inputmode="field.key === 'taxNumber' ? 'numeric' : undefined" :maxlength="field.key === 'taxNumber' ? 10 : 80" :invalid="!!errors[field.key]" :describedby="errorId" /></template>
        </FormField>
      </template>
    </fieldset>
    <BaseCheckbox v-model="form.isDefault">Varsayılan adres yap</BaseCheckbox>
    <BaseButton type="submit" :loading="saving">Adresi Kaydet</BaseButton>
  </form>
</template>
