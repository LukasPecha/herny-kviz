import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import questionsData from '@/questions.json'

export const useQuizStore = defineStore('quiz', () => {
  const categories = ['Všetky', ...new Set(questionsData.map((q) => q.category))]
  const selectedCategory = ref('Všetky')
  const questions = ref([...questionsData])
  const currentIndex = ref(0)
  const score = ref(0)
  const finished = ref(false)

  const currentQuestion = computed(() => questions.value[currentIndex.value])
  const percent = computed(() => Math.round((score.value / questions.value.length) * 100))

  function start(category = selectedCategory.value) {
    selectedCategory.value = category
    questions.value =
      category === 'Všetky'
        ? [...questionsData]
        : questionsData.filter((q) => q.category === category)
    currentIndex.value = 0
    score.value = 0
    finished.value = false
  }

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
    start()
  }

  return {
    categories,
    selectedCategory,
    questions,
    currentIndex,
    score,
    finished,
    currentQuestion,
    percent,
    start,
    answer,
    reset
  }
})