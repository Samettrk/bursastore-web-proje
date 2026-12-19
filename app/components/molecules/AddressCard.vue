<script setup lang="ts">
import type { Address } from '~/types/customer'
defineProps<{ address: Address }>()
</script>
<template><article class="address-card sheet flow"><div class="between"><h3>{{ address.title }}</h3><BaseBadge v-if="address.isDefault">Varsayılan</BaseBadge></div><p>{{ address.name }} · {{ address.phone }}</p><p>{{ address.street }}</p><p>{{ address.district }} / {{ address.city }}<span v-if="address.postalCode"> · {{ address.postalCode }}</span></p><p v-if="address.invoice?.kind === 'company'">Kurumsal fatura · {{ address.invoice.company }}</p><slot /></article></template>
<style scoped>.address-card { gap:4px; padding:15px; }</style>
