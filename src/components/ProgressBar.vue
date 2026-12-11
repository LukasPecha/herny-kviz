<script setup>
import { computed } from 'vue'

const props = defineProps({
  current: { type: Number, required: true },
  total: { type: Number, required: true }
})

const percent = computed(() => (props.current / props.total) * 100)
</script>

<template>
  <div class="progress">
    <p class="label">Otázka {{ current }} z {{ total }}</p>
    <div class="track">
      <div class="fill" :style="{ width: percent + '%' }"></div>
    </div>
  </div>
</template>

<style scoped>
.progress {
  margin-bottom: 1rem;
}

.label {
  margin: 0 0 0.4rem;
  font-size: 0.9rem;
  color: #4b5563;
}

.track {
  height: 10px;
  background: #e0e7ff;
  border-radius: 999px;
  overflow: hidden;
}

.fill {
  height: 100%;
  background: #4f46e5;
  transition: width 0.3s ease;
}
</style>