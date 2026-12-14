<script setup>
defineProps({
  entries: { type: Array, required: true }
})

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('sk-SK')
}
</script>

<template>
  <p v-if="entries.length === 0" class="empty">
    Rebríček je zatiaľ prázdny. Zahraj si kvíz a buď prvý.
  </p>
  <div v-else class="table-wrap">
    <table class="table">
      <thead>
        <tr>
          <th>#</th>
          <th>Meno</th>
          <th>Kategória</th>
          <th>Skóre</th>
          <th>Úspešnosť</th>
          <th>Dátum</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(entry, index) in entries" :key="entry.id">
          <td>{{ index + 1 }}</td>
          <td>{{ entry.name }}</td>
          <td>{{ entry.category ?? 'Všetky' }}</td>
          <td>{{ entry.score }} / {{ entry.total }}</td>
          <td>{{ entry.percent }} %</td>
          <td>{{ formatDate(entry.date) }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.table-wrap {
  overflow-x: auto;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.table {
  width: 100%;
  border-collapse: collapse;
  background: white;
}

th,
td {
  padding: 0.75rem 1rem;
  text-align: left;
  white-space: nowrap;
}

th {
  background: #eef2ff;
  color: #3730a3;
}

tr + tr td {
  border-top: 1px solid #e5e7eb;
}

.empty {
  color: #4b5563;
}
</style>