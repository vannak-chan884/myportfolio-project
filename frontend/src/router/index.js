import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

// Public portfolio pages are server-rendered by Laravel (D-005a), so they are
// intentionally NOT routes of this SPA. This router covers only the landing
// placeholder for now; auth, dashboard, editor and admin routes come later.
export default createRouter({
  history: createWebHistory(),
  routes: [{ path: '/', name: 'home', component: HomeView }],
})
