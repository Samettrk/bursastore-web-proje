<script setup lang="ts">
defineProps<{ title: string; description: string; image?: string }>()
</script>

<template>
  <section class="category-cover">
    <img v-if="image" :src="image" alt="" decoding="async" />
    <div class="copy">
      <h1>{{ title }}</h1>
      <p>{{ description }}</p>
    </div>
  </section>
</template>

<style scoped>
.category-cover { position:relative; isolation:isolate; overflow:hidden; background:#16492f; min-height:clamp(126px,17vw,230px); border-radius:17px; color:white; display:grid; align-content:center; padding:clamp(17px,4vw,54px); }
.category-cover img { position:absolute; z-index:-2; inset:0 0 0 auto; width:62%; height:100%; object-fit:cover; object-position:center; }
.category-cover::before { content:''; position:absolute; z-index:-1; inset:0; background:linear-gradient(90deg,#16492f 36%,#16492fef 45%,#16492f00 75%); }
.copy { display:grid; gap:5px; max-width:50%; }
h1 { font:400 clamp(34px,5vw,68px)/1 var(--font-logo); }
p { max-width:37ch; }
@media(max-width:640px) {
  .category-cover { min-height:157px; }
  .category-cover img { width:68%; }
  .category-cover::before { background:linear-gradient(90deg,#16492f 25%,#16492ffc 38%,#16492fae 61%,#16492f00 100%); }
  .copy { max-width:69%; }
}
</style>
