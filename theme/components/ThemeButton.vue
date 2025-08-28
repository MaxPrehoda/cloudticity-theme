<template>
  <button 
    class="theme-button"
    :class="[variant, size, { disabled: disabled }]"
    :disabled="disabled"
    @click="handleClick"
  >
    <span class="button-content">
      <slot name="icon" />
      <span v-if="$slots.default" class="button-text">
        <slot />
      </span>
    </span>
    <div class="button-overlay" />
  </button>
</template>

<script setup>
const props = defineProps({
  variant: {
    type: String,
    default: 'primary', // 'primary', 'secondary', 'outline', 'ghost'
    validator: (value) => ['primary', 'secondary', 'outline', 'ghost'].includes(value)
  },
  size: {
    type: String,
    default: 'medium', // 'small', 'medium', 'large'
    validator: (value) => ['small', 'medium', 'large'].includes(value)
  },
  disabled: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['click'])

const handleClick = (event) => {
  if (!props.disabled) {
    emit('click', event)
  }
}
</script>

<style scoped>
.theme-button {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: 0.5rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 200ms ease;
  overflow: hidden;
  outline: none;
  font-family: inherit;
}

.theme-button:focus-visible {
  box-shadow: 0 0 0 2px var(--primary-accent);
}

.button-content {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  position: relative;
  z-index: 1;
}

.button-overlay {
  position: absolute;
  inset: 0;
  background: rgba(255, 255, 255, 0.1);
  opacity: 0;
  transition: opacity 200ms ease;
}

.theme-button:hover .button-overlay {
  opacity: 1;
}

/* Variants */
.primary {
  background-color: var(--primary-accent);
  color: white;
}

.primary:hover {
  background-color: var(--primary-dark);
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(3, 125, 155, 0.3);
}

.secondary {
  background-color: var(--secondary-accent);
  color: var(--neutral-darkest);
}

.secondary:hover {
  background-color: var(--secondary-accent-dark);
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(222, 172, 30, 0.3);
}

.outline {
  background-color: transparent;
  border: 2px solid var(--primary-accent);
  color: var(--primary-accent);
}

.outline:hover {
  background-color: var(--primary-accent);
  color: white;
}

html.dark .outline {
  border-color: var(--primary-light);
  color: var(--primary-light);
}

html.dark .outline:hover {
  background-color: var(--primary-light);
  color: var(--primary-dark);
}

.ghost {
  background-color: transparent;
  color: var(--neutral-darker);
}

.ghost:hover {
  background-color: var(--primary-lightest);
}

html.dark .ghost {
  color: var(--neutral-lighter);
}

html.dark .ghost:hover {
  background-color: var(--primary-dark);
}

/* Sizes */
.small {
  padding: 0.5rem 1rem;
  font-size: 0.875rem;
}

.medium {
  padding: 0.75rem 1.5rem;
  font-size: 1rem;
}

.large {
  padding: 1rem 2rem;
  font-size: 1.125rem;
}

/* Disabled state */
.disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none !important;
  box-shadow: none !important;
}

.disabled .button-overlay {
  display: none;
}
</style>