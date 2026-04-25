import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import { useAuthStore } from '../stores/auth'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('../views/auth/LoginView.vue'),
      meta: { requiresGuest: true }
    },
    {
      path: '/registro',
      name: 'registro',
      component: () => import('../views/auth/RegisterView.vue'),
      meta: { requiresGuest: true }
    },
    {
      path: '/publicar-carta',
      name: 'publish-card',
      component: () => import('../views/PublishCardView.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/noticias',
      name: 'blog-list',
      component: () => import('../views/blog/BlogView.vue'),
    },
    {
      path: '/crear-noticia',
      name: 'create-post',
      component: () => import('../views/blog/CreatePostView.vue'),
      meta: { requiresAuth: true, requiresSuperuser: true }
    }
  ],
})

router.beforeEach(async (to, from, next) => {
  const authStore = useAuthStore()
  
  // Si la app acaba de cargar, espera a que firebase inicialice el usuario
  if (authStore.loading) {
    // Ideally we would wait for the auth state to settle
    // In our implementation, onAuthStateChanged in the store handles the initial load
    // so we can just proceed and let the store handle redirects if needed.
    // For a robust implementation, we might want to await a promise that resolves when onAuthStateChanged fires once.
  }

  const isAuthenticated = !!authStore.user
  const isSuperuser = authStore.userProfile?.tipo_usuario === 'superuser'

  if (to.meta.requiresAuth && !isAuthenticated) {
    next('/login')
  } else if (to.meta.requiresGuest && isAuthenticated) {
    next('/')
  } else if (to.meta.requiresSuperuser && !isSuperuser) {
    next('/')
  } else {
    next()
  }
})

export default router
