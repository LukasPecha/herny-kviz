<script setup>
defineProps({
  text: { type: String, required: true }
})

const emit = defineEmits(['select'])
</script>

<template>
  <button class="answer-button" @click="emit('select')">
    {{ text }}
  </button>
</template>

<style scoped>
.answer-button {
  padding: 0.8rem 1rem;
  border: 2px solid #c7d2fe;
  border-radius: 8px;
  background: white;
  font-size: 1rem;
  text-align: left;
  cursor: pointer;
}

.answer-button:hover {
  border-color: #4f46e5;
  background: #eef2ff;
}
</style>