<script setup>
import { useQuizStore } from '@/stores/quiz'
import QuestionCard from '@/components/QuestionCard.vue'

const quiz = useQuizStore()
</script>

<template>
  <section>
    <h1>Kvíz</h1>
    <QuestionCard :question="quiz.currentQuestion" @answer="quiz.answer" />
    <p>Skóre: {{ quiz.score }}</p>
  </section>
</template>