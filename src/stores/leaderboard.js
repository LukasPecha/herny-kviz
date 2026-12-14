import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

const STORAGE_KEY = 'herny-kviz-leaderboard'

function loadEntries() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export const useLeaderboardStore = defineStore('leaderboard', () => {
  const entries = ref(loadEntries())

  const topEntries = computed(() =>
    [...entries.value]
      .sort((a, b) => b.percent - a.percent || a.id - b.id)
      .slice(0, 10)
  )

  function persist() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries.value))
  }

  function addEntry(name, score, total, category) {
    entries.value.push({
      id: Date.now(),
      name,
      score,
      total,
      category,
      percent: Math.round((score / total) * 100),
      date: new Date().toISOString()
    })
    persist()
  }

  function clear() {
    entries.value = []
    persist()
  }

  return { entries, topEntries, addEntry, clear }
})