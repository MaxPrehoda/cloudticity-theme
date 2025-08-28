<template>
  <div 
    class="slidev-progress-bar"
    :class="{ 'progress-visible': showProgress }"
  >
    <div 
      class="progress-fill"
      :style="{ width: `${progress}%` }"
    />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $slidev } = useSlideContext()

const progress = computed(() => {
  if (!$slidev?.nav) return 0
  return Math.round(($slidev.nav.currentPage / $slidev.nav.total) * 100)
})

const showProgress = computed(() => {
  return $slidev?.nav?.currentPage > 1
})
</script>

<style scoped>
.slidev-progress-bar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 50;
  height: 4px;
  background-color: rgba(237, 237, 237, 0.5);
  opacity: 0;
  transition: opacity 300ms;
}

html.dark .slidev-progress-bar {
  background-color: rgba(57, 57, 57, 0.5);
}

.progress-visible {
  opacity: 1;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(to right, var(--primary-accent), var(--secondary-accent));
  transition: all 500ms ease-out;
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
  position: relative;
}

.progress-fill::after {
  content: '';
  position: absolute;
  right: 0;
  top: 0;
  width: 8px;
  height: 100%;
  background-color: var(--secondary-accent);
  border-radius: 0 9999px 9999px 0;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

@keyframes pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}
</style>