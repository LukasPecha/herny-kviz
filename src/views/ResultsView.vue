<script setup>
import { useRouter } from 'vue-router'
import { useQuizStore } from '@/stores/quiz'
import { useLeaderboardStore } from '@/stores/leaderboard'
import ScoreBoard from '@/components/ScoreBoard.vue'
import ResultSummary from '@/components/ResultSummary.vue'
import NameForm from '@/components/NameForm.vue'

const quiz = useQuizStore()
const leaderboard = useLeaderboardStore()
const router = useRouter()

if (!quiz.finished) {
  router.replace({ name: 'home' })
}

function saveScore(name) {
  leaderboard.addEntry(name, quiz.score, quiz.questions.length, quiz.selectedCategory)
  quiz.reset()
  router.push({ name: 'leaderboard' })
}

function restart() {
  router.push({ name: 'quiz' })
}
</script>

<template>
  <section v-if="quiz.finished">
    <h1>Výsledky</h1>
    <ScoreBoard
      :score="quiz.score"
      :total="quiz.questions.length"
      :percent="quiz.percent"
    />
    <NameForm @save="saveScore" />
    <ResultSummary :percent="quiz.percent" @restart="restart" />
  </section>
</template>