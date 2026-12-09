import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import questionsData from '@/questions.json'

export const useQuizStore = defineStore('quiz', () => {
  const questions = ref(questionsData)
  const currentIndex = ref(0)
  const score = ref(0)
  const finished = ref(false)

  const currentQuestion = computed(() => questions.value[currentIndex.value])
  const progress = computed(() => (currentIndex.value / questions.value.length) * 100)

  function answer(selectedIndex) {
    if (selectedIndex === currentQuestion.value.correct) {
      score.value++
    }
    if (currentIndex.value < questions.value.length - 1) {
      currentIndex.value++
    } else {
      finished.value = true
    }
  }

  function reset() {
    currentIndex.value = 0
    score.value = 0
    finished.value = false
  }

  return {
    questions,
    currentIndex,
    score,
    finished,
    currentQuestion,
    progress,
    answer,
    reset
  }
})