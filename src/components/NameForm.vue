<script setup>
import { ref, computed } from 'vue'

const name = ref('')
const emit = defineEmits(['save'])

const trimmedName = computed(() => name.value.trim())

function submit() {
  if (trimmedName.value) {
    emit('save', trimmedName.value)
  }
}
</script>

<template>
  <form class="name-form" @submit.prevent="submit">
    <label for="player-name">Tvoje meno do rebríčka</label>
    <div class="row">
      <input
        id="player-name"
        v-model="name"
        type="text"
        maxlength="20"
        placeholder="Napr. Lukas"
      />
      <button type="submit" :disabled="!trimmedName">Uložiť</button>
    </div>
  </form>
</template>

<style scoped>
.name-form {
  margin-top: 1.5rem;
  text-align: center;
}

label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: bold;
}

.row {
  display: flex;
  gap: 0.5rem;
  justify-content: center;
}

input {
  padding: 0.7rem 1rem;
  border: 2px solid #c7d2fe;
  border-radius: 8px;
  font-size: 1rem;
}

button {
  padding: 0.7rem 1.2rem;
  border: none;
  border-radius: 8px;
  background: #4f46e5;
  color: white;
  font-size: 1rem;
  cursor: pointer;
}

button:disabled {
  background: #a5b4fc;
  cursor: not-allowed;
}
</style>