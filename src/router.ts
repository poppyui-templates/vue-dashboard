import { createRouter, createWebHistory } from 'vue-router'
import DashboardPage from './pages/Dashboard.vue'

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'dashboard', component: DashboardPage },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
})
