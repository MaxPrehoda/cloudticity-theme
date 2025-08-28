<template>
  <div class="slidev-layout default">
    <slot />
    <ProgressBar />
    <Corner />
  </div>
</template>

<script setup>
import ProgressBar from '../components/ProgressBar.vue'
import Corner from '../components/Corner.vue'
</script>

<style scoped>
.default {
  @apply px-14 py-10;
}
</style>