<template>
  <div class="slidev-layout cover">
    <div class="layout-cover">
      <div class="cover-content">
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
.cover {
  padding: 3.5rem;
}

.cover-content {
  text-align: center;
  max-width: 800px;
  margin: 0 auto;
}

.cover-content h1 {
  margin-bottom: 2rem;
}

.cover-content p {
  font-size: 1.25rem;
  margin-bottom: 2rem;
  opacity: 0.9;
}

@media (min-width: 768px) {
  .cover-content p {
    font-size: 1.5rem;
  }
}
</style>