<script setup>
import { computed } from 'vue'

const props = defineProps({
  percent: { type: Number, required: true }
})

const emit = defineEmits(['restart'])

const message = computed(() => {
  if (props.percent >= 80) return 'Výborne, si skutočný hráč!'
  if (props.percent >= 50) return 'Slušný výsledok, ale dá sa zlepšiť.'
  return 'Treba si pozrieť viac gameplayov.'
})
</script>

<template>
  <div class="summary">
    <p class="message">{{ message }}</p>
    <button class="restart" @click="emit('restart')">Hrať znova</button>
  </div>
</template>

<style scoped>
.summary {
  text-align: center;
  margin-top: 1.5rem;
}

.message {
  font-size: 1.1rem;
  margin-bottom: 1rem;
}

.restart {
  padding: 0.8rem 1.5rem;
  border: none;
  border-radius: 8px;
  background: #4f46e5;
  color: white;
  font-size: 1rem;
  cursor: pointer;
}

.restart:hover {
  background: #4338ca;
}
</style>