<script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useQuizStore } from '@/stores/quiz'
import QuestionCard from '@/components/QuestionCard.vue'
import ProgressBar from '@/components/ProgressBar.vue'

const quiz = useQuizStore()
const router = useRouter()

onMounted(() => {
  quiz.reset()
})

function handleAnswer(selectedIndex) {
  quiz.answer(selectedIndex)
  if (quiz.finished) {
    router.push({ name: 'results' })
  }
}
</script>

<template>
  <section>
    <h1>Kvíz</h1>
    <ProgressBar :current="quiz.currentIndex + 1" :total="quiz.questions.length" />
    <QuestionCard :question="quiz.currentQuestion" @answer="handleAnswer" />
    <p>Skóre: {{ quiz.score }}</p>
  </section>
</template>