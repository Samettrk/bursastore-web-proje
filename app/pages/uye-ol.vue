<script setup lang="ts">
definePageMeta({layout:'auth',middleware:'guest'})
usePageMeta('Üye Ol','Örnek alışveriş hesabınızı oluşturun.')
</script>
<template><section class="sheet flow"><h1>Üye Ol</h1><AccountForm mode="register" @success="navigateTo('/hesabim')" /></section></template>
