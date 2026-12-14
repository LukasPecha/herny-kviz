<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useQuizStore } from '@/stores/quiz'
import CategoryPicker from '@/components/CategoryPicker.vue'

const quiz = useQuizStore()
const router = useRouter()
const category = ref(quiz.selectedCategory)

function startQuiz() {
  quiz.start(category.value)
  router.push({ name: 'quiz' })
}
</script>

<template>
  <section>
    <h1>Herný kvíz</h1>
    <p class="lead">Otestuj svoje vedomosti o videohrách. Vyber si hru a spusti kvíz.</p>
    <CategoryPicker v-model="category" :categories="quiz.categories" />
    <button class="start" @click="startQuiz">Spustiť kvíz</button>
  </section>
</template>

<style scoped>
.lead {
  font-size: 1.1rem;
  color: #4b5563;
}

.start {
  padding: 0.9rem 2rem;
  border: none;
  border-radius: 8px;
  background: #4f46e5;
  color: white;
  font-size: 1.1rem;
  cursor: pointer;
}

.start:hover {
  background: #4338ca;
}
</style>