<script setup>
defineProps({
  categories: { type: Array, required: true },
  modelValue: { type: String, required: true }
})

const emit = defineEmits(['update:modelValue'])
</script>

<template>
  <div class="picker">
    <button
      v-for="category in categories"
      :key="category"
      type="button"
      class="chip"
      :class="{ active: category === modelValue }"
      :aria-pressed="category === modelValue"
      @click="emit('update:modelValue', category)"
    >
      {{ category }}
    </button>
  </div>
</template>

<style scoped>
.picker {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin: 1.5rem 0;
}

.chip {
  padding: 0.6rem 1.1rem;
  border: 2px solid #c7d2fe;
  border-radius: 999px;
  background: white;
  font-size: 1rem;
  cursor: pointer;
}

.chip:hover {
  border-color: #4f46e5;
}

.chip.active {
  background: #4f46e5;
  border-color: #4f46e5;
  color: white;
}
</style>