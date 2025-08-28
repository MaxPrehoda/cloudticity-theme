<template>
  <div class="slidev-corner" v-if="showCorner">
    <div class="corner-content">
      <div class="logo-section" v-if="logo">
        <img :src="logo" :alt="logoAlt" class="corner-logo" />
      </div>
      <div class="info-section">
        <div class="slide-info" v-if="showSlideNumber">
          <span class="slide-number">{{ currentSlide }}</span>
          <span class="slide-separator">/</span>
          <span class="total-slides">{{ totalSlides }}</span>
        </div>
        <div class="author-info" v-if="author">
          <span class="author-name">{{ author }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $slidev } = useSlideContext()

const props = defineProps({
  logo: {
    type: String,
    default: ''
  },
  logoAlt: {
    type: String,
    default: 'Logo'
  },
  author: {
    type: String,
    default: ''
  },
  showSlideNumber: {
    type: Boolean,
    default: true
  },
  position: {
    type: String,
    default: 'bottom-right',
    validator: (value) => ['bottom-right', 'bottom-left', 'top-right', 'top-left'].includes(value)
  }
})

const currentSlide = computed(() => $slidev?.nav?.currentPage || 1)
const totalSlides = computed(() => $slidev?.nav?.total || 1)

const showCorner = computed(() => {
  return currentSlide.value > 1 || props.logo || props.author
})
</script>

<style scoped>
.slidev-corner {
  position: fixed;
  z-index: 40;
  pointer-events: none;
  bottom: 1rem;
  right: 1rem;
}

.corner-content {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  background-color: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(8px);
  border-radius: 0.5rem;
  padding: 0.5rem 0.75rem;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(237, 237, 237, 0.5);
  font-size: 0.875rem;
}

html.dark .corner-content {
  background-color: rgba(57, 57, 57, 0.9);
  border-color: rgba(88, 88, 88, 0.5);
}

.logo-section {
  display: flex;
  align-items: center;
}

.corner-logo {
  height: 1.5rem;
  width: auto;
  border-radius: 0.125rem;
}

.info-section {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.25rem;
}

.slide-info {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  color: var(--neutral-dark);
  font-family: ui-monospace, SFMono-Regular, "SF Mono", monospace;
  font-weight: 500;
}

html.dark .slide-info {
  color: var(--neutral-light);
}

.slide-number {
  color: var(--primary-accent);
  font-weight: 600;
}

html.dark .slide-number {
  color: var(--primary-light);
}

.slide-separator {
  color: var(--neutral-default);
}

.total-slides {
  color: var(--neutral-dark);
}

html.dark .total-slides {
  color: var(--neutral-light);
}

.author-info {
  font-size: 0.75rem;
  color: var(--neutral-default);
  font-weight: 500;
}

html.dark .author-info {
  color: var(--neutral-light);
}

.author-name {
  opacity: 0.75;
}
</style>