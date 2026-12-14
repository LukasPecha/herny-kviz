<script setup>
import { useLeaderboardStore } from '@/stores/leaderboard'
import LeaderboardTable from '@/components/LeaderboardTable.vue'

const leaderboard = useLeaderboardStore()

function clearAll() {
  if (window.confirm('Naozaj chceš vymazať celý rebríček?')) {
    leaderboard.clear()
  }
}
</script>

<template>
  <section>
    <h1>Rebríček</h1>
    <LeaderboardTable :entries="leaderboard.topEntries" />
    <button
      v-if="leaderboard.entries.length > 0"
      class="clear"
      @click="clearAll"
    >
      Vymazať rebríček
    </button>
  </section>
</template>

<style scoped>
.clear {
  margin-top: 1rem;
  padding: 0.6rem 1rem;
  border: 2px solid #dc2626;
  border-radius: 8px;
  background: white;
  color: #dc2626;
  cursor: pointer;
}

.clear:hover {
  background: #fef2f2;
}
</style>