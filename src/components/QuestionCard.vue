<script setup>
import AnswerButton from '@/components/AnswerButton.vue'

defineProps({
  question: { type: Object, required: true }
})

const emit = defineEmits(['answer'])
</script>

<template>
  <div class="question-card">
    <span class="category">{{ question.category }}</span>
    <h2>{{ question.question }}</h2>
    <div class="answers">
      <AnswerButton
        v-for="(answer, index) in question.answers"
        :key="index"
        :text="answer"
        @select="emit('answer', index)"
      />
    </div>
  </div>
</template>

<style scoped>
.question-card {
  background: white;
  padding: 1.5rem;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.category {
  font-size: 0.85rem;
  color: #4f46e5;
  font-weight: bold;
}

.answers {
  display: grid;
  gap: 0.75rem;
  margin-top: 1rem;
}
</style>