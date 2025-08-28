<template>
  <div class="slidev-layout center">
    <div class="layout-center">
      <div class="center-content">
        <slot />
      </div>
    </div>
    <ProgressBar />
    <Corner />
  </div>
</template>

<script setup>
import ProgressBar from '../components/ProgressBar.vue'
import Corner from '../components/Corner.vue'
</script>

<style scoped>
.center {
  padding: 3.5rem;
}

.center-content {
  max-width: 800px;
  margin: 0 auto;
}
</style>