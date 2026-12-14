<script setup>
defineProps({
  score: { type: Number, required: true },
  total: { type: Number, required: true },
  percent: { type: Number, required: true }
})
</script>

<template>
  <div class="scoreboard">
    <p class="points">{{ score }} / {{ total }}</p>
    <p class="percent">{{ percent }} %</p>
  </div>
</template>

<style scoped>
.scoreboard {
  text-align: center;
  background: white;
  padding: 1.5rem;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.points {
  margin: 0;
  font-size: 3rem;
  font-weight: bold;
  color: #4f46e5;
}

.percent {
  margin: 0.25rem 0 0;
  font-size: 1.2rem;
  color: #4b5563;
}
</style>