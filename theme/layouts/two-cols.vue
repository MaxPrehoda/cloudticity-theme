<template>
  <div class="slidev-layout two-cols">
    <div class="layout-two-cols">
      <div class="col-left">
        <slot />
      </div>
      <div class="col-right">
        <slot name="right" />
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
.two-cols {
  padding: 3.5rem;
}

.col-left, .col-right {
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.col-left {
  padding-right: 2rem;
}

.col-right {
  padding-left: 2rem;
}

@media (max-width: 768px) {
  .layout-two-cols {
    display: block;
  }
  
  .col-left, .col-right {
    padding: 0;
    margin-bottom: 2rem;
  }
  
  .col-right {
    margin-bottom: 0;
  }
}
</style>