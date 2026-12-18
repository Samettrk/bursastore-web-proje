<script setup lang="ts">
import { reactive } from 'vue'
import type { Address } from '~/types/customer'
const props = defineProps<{ value?: Address; prefix: string }>()
const emit = defineEmits<{ save: [address: Address] }>()
const form = reactive<Address>(props.value ? { ...props.value } : { id:'',title:'',name:'',phone:'',city:'',district:'',street:'',isDefault:false })
const { errors, validate } = useFormValidation(form as Address & Record<string,unknown>)
const fieldNames = [{key:'title',label:'Adres Başlığı'},{key:'name',label:'Ad Soyad'},{key:'phone',label:'Telefon'},{key:'city',label:'İl'},{key:'district',label:'İlçe'},{key:'street',label:'Açık Adres'}] as const
function save() {
  const validateText = (key: typeof fieldNames[number]['key'], length = 2) => () => form[key].trim().length >= length ? '' : 'Bu alanı doldurun.'
  if (!validate({title:validateText('title'),name:validateText('name',4),phone:()=>validPhone(form.phone)?'':'Geçerli cep telefonu yazın.',city:validateText('city'),district:validateText('district'),street:validateText('street',8)})) return
  emit('save', {...form, title:form.title.trim(),name:form.name.trim(),city:form.city.trim(),district:form.district.trim(),street:form.street.trim()})
}
</script>
<template>
  <form class="form-stack" novalidate @submit.prevent="save">
    <FormField v-for="field in fieldNames" :id="prefix + '-' + field.key" :key="field.key" :label="field.label" :error="errors[field.key]">
      <template #default="{errorId}"><BaseInput :id="prefix + '-' + field.key" v-model="form[field.key]" :type="field.key === 'phone' ? 'tel' : 'text'" :invalid="!!errors[field.key]" :describedby="errorId" :maxlength="field.key === 'street' ? 160 : 60" /></template>
    </FormField>
    <BaseCheckbox v-model="form.isDefault">Varsayılan adres yap</BaseCheckbox>
    <BaseButton type="submit">Adresi Kaydet</BaseButton>
  </form>
</template>
