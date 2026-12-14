    <script setup>
</script>

<template>
  <nav class="navbar">
    <span class="logo">Herný kvíz</span>
    <ul class="links">
      <li><RouterLink :to="{ name: 'home' }">Domov</RouterLink></li>
      <li><RouterLink :to="{ name: 'quiz' }">Kvíz</RouterLink></li>
      <li><RouterLink :to="{ name: 'leaderboard' }">Rebríček</RouterLink></li>
    </ul>
  </nav>
</template>

<style scoped>
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background: #1e1b4b;
  color: white;
}

.logo {
  font-weight: bold;
  font-size: 1.2rem;
}

.links {
  display: flex;
  gap: 1.5rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.links a {
  color: #c7d2fe;
  text-decoration: none;
}

.links a:hover,
.links a.router-link-exact-active {
  color: white;
  text-decoration: underline;
}

@media (max-width: 600px) {
  .navbar {
    flex-direction: column;
    gap: 0.75rem;
    padding: 1rem;
  }
}
</style>