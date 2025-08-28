<template>
  <div class="theme-logo" :class="{ 'logo-dark': dark }">
    <div class="logo-content">
      <div class="logo-icon">
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="12" cy="12" r="3" :fill="iconColor" />
          <path d="M12 1v6m0 8v6m11-7h-6m-8 0H1" :stroke="iconColor" stroke-width="2" stroke-linecap="round"/>
        </svg>
      </div>
      <div class="logo-text" v-if="showText">
        <span class="brand-name">{{ brandName }}</span>
        <span class="tagline" v-if="tagline">{{ tagline }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  brandName: {
    type: String,
    default: 'Cloudticity'
  },
  tagline: {
    type: String,
    default: ''
  },
  showText: {
    type: Boolean,
    default: true
  },
  dark: {
    type: Boolean,
    default: false
  },
  size: {
    type: String,
    default: 'medium', // 'small', 'medium', 'large'
    validator: (value) => ['small', 'medium', 'large'].includes(value)
  }
})

const iconColor = computed(() => {
  return props.dark ? 'var(--primary-accent)' : 'var(--primary-default)'
})
</script>

<style scoped>
.theme-logo {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
}

.logo-content {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.logo-icon {
  width: 2rem;
  height: 2rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.logo-icon svg {
  width: 100%;
  height: 100%;
}

.logo-text {
  display: flex;
  flex-direction: column;
  gap: 0.125rem;
}

.brand-name {
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--primary-darker);
  line-height: 1;
}

.logo-dark .brand-name {
  color: var(--primary-accent);
}

.tagline {
  font-size: 0.75rem;
  color: var(--neutral-dark);
  opacity: 0.8;
  line-height: 1;
}

.logo-dark .tagline {
  color: var(--neutral-light);
}

/* Size variants */
.theme-logo.small .logo-icon {
  width: 1.5rem;
  height: 1.5rem;
}

.theme-logo.small .brand-name {
  font-size: 1rem;
}

.theme-logo.small .tagline {
  font-size: 0.625rem;
}

.theme-logo.large .logo-icon {
  width: 3rem;
  height: 3rem;
}

.theme-logo.large .brand-name {
  font-size: 1.75rem;
}

.theme-logo.large .tagline {
  font-size: 0.875rem;
}
</style>