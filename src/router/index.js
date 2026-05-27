import DashboardView from '@/views/dashboard-view.vue'
import LoginView from '@/views/login-view.vue'
import StockView from '@/views/stock-view.vue'
import TrackingView from '@/views/tracking-view.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'dashboard',
      component: DashboardView,
      meta: { title: 'Dashboard | SITTA UT' }
    },
    {
      path: '/login',
      name: 'login',
      component: LoginView,
      meta: { title: 'Login | SITTA UT' }
    },
    {
      path: '/stock',
      name: 'stock',
      component: StockView,
      meta: { title: 'Informasi Bahan Ajar | SITTA UT' }
    },
    {
      path: '/tracking',
      name: 'tracking',
      component: TrackingView,
      meta: { title: 'Tracking Bahan Ajar | SITTA UT' }
    }
  ],
})

router.beforeEach((to, from) => {
  document.title = to.meta.title || 'SITTA UT'
  return
})

export default router
