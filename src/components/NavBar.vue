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
  padding: 0.9rem 2rem;
  background: #1e1b4b;
  color: white;
}

.logo {
  font-weight: bold;
  font-size: 1.2rem;
}

.links {
  display: flex;
  gap: 0.6rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.links a {
  display: inline-block;
  padding: 0.5rem 1.1rem;
  border: 2px solid transparent;
  border-radius: 999px;
  color: #c7d2fe;
  text-decoration: none;
  font-weight: 500;
  transition: background 0.2s, color 0.2s, border-color 0.2s;
}

.links a:hover {
  background: rgba(199, 210, 254, 0.15);
  color: white;
}

.links a.router-link-exact-active {
  background: #4f46e5;
  border-color: #6366f1;
  color: white;
}

@media (max-width: 600px) {
  .navbar {
    flex-direction: column;
    gap: 0.75rem;
    padding: 1rem;
  }
}
</style>