import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/kviz', name: 'quiz', component: () => import('../views/QuizView.vue') },
    { path: '/vysledky', name: 'results', component: () => import('../views/ResultsView.vue') },
    { path: '/rebricek', name: 'leaderboard', component: () => import('../views/LeaderboardView.vue') }
  ]
})

export default router