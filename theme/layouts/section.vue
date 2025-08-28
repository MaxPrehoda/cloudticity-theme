<template>
  <div class="slidev-layout section">
    <div class="layout-section">
      <div class="section-content">
        <slot />
      </div>
    </div>
    <ProgressBar />
  </div>
</template>

<script setup>
import ProgressBar from '../components/ProgressBar.vue'
</script>

<style scoped>
.section {
  padding: 3.5rem;
}

.section-content {
  text-align: center;
  max-width: 600px;
  margin: 0 auto;
}

.section-content h1 {
  margin-bottom: 1rem;
}
</style>