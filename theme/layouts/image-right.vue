<template>
  <div class="slidev-layout image-right">
    <div class="layout-image-right">
      <div class="content-left">
        <slot />
      </div>
      <div class="image-right" :style="{ backgroundImage: image ? `url(${image})` : '' }">
        <slot name="image" v-if="!image" />
      </div>
    </div>
    <ProgressBar />
    <Corner />
  </div>
</template>

<script setup>
import ProgressBar from '../components/ProgressBar.vue'
import Corner from '../components/Corner.vue'

const props = defineProps({
  image: {
    type: String,
    default: ''
  }
})
</script>

<style scoped>
.image-right {
  padding: 3.5rem;
}

.layout-image-right {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  height: 100%;
}

.content-left {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding-right: 1rem;
}

.image-right {
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  border-radius: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 300px;
}

@media (max-width: 768px) {
  .layout-image-right {
    display: block;
  }
  
  .content-left {
    padding-right: 0;
    margin-bottom: 2rem;
  }
  
  .image-right {
    min-height: 200px;
  }
}
</style>