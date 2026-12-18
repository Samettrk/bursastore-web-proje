<script setup lang="ts">
definePageMeta({layout:'auth',middleware:'guest'})
const route = useRoute()
usePageMeta('Üye Girişi','BursaStore demo hesabınıza giriş yapın.')
</script>
<template><section class="sheet flow"><h1>Üye Girişi</h1><AccountForm mode="login" @success="navigateTo(safeRedirect(route.query.next))" /></section></template>
