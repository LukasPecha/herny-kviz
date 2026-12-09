<script setup>
import { useQuizStore } from '@/stores/quiz'

const quiz = useQuizStore()
</script>

<template>
  <section>
    <h1>Kvíz</h1>
    <p>{{ quiz.currentQuestion.question }}</p>
    <p>Skóre: {{ quiz.score }}</p>
    <button @click="quiz.answer(1)">Odpoveď 2</button>
  </section>
</template>