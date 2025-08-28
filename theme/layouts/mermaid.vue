<template>
  <div class="slidev-layout mermaid">
    <div 
      class="layout-mermaid"
      :class="{
        'mermaid-left': position === 'left',
        'mermaid-right': position === 'right',
        'mermaid-full': !position || position === 'center'
      }"
    >
      <div class="content" v-if="position">
        <slot />
      </div>
      <div 
        class="mermaid-container"
        :style="{
          maxWidth: size === 'small' ? '400px' : size === 'large' ? '100%' : '800px',
          maxHeight: size === 'small' ? '300px' : size === 'large' ? '100%' : '600px'
        }"
      >
        <slot name="diagram" />
      </div>
      <div class="content" v-if="!position || position === 'center'">
        <slot v-if="!position || position === 'center'" />
      </div>
    </div>
    <ProgressBar />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import ProgressBar from '../components/ProgressBar.vue'

const props = defineProps({
  position: {
    type: String,
    default: 'center', // 'left', 'right', 'center'
    validator: (value) => ['left', 'right', 'center'].includes(value)
  },
  size: {
    type: String,
    default: 'medium', // 'small', 'medium', 'large'
    validator: (value) => ['small', 'medium', 'large'].includes(value)
  }
})
</script>

<style scoped>
.mermaid {
  @apply px-14 py-10;
}

.content {
  @apply px-4;
}

.mermaid-full {
  @apply flex flex-col;
}

.mermaid-full .content {
  @apply text-center mb-4;
}
</style>