<template>
  <NuxtLoadingIndicator color="#169247" />
  <NuxtLayout><NuxtPage /></NuxtLayout>
</template>

<script setup lang="ts">
useHead({ titleTemplate: title => title ? `${title} | BursaStore Demo` : 'BursaStore Demo' })
</script>
