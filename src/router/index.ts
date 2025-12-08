import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Home',
    component: () => import('@/pages/Home.vue'),
    meta: {
      title: 'Sebastian Wagner - Fullstack Developer'
    }
  },
  {
    path: '/projects/:id',
    name: 'ProjectDetail',
    component: () => import('@/pages/ProjectDetail.vue'),
    meta: {
      title: 'Projekt Details - Sebastian Wagner'
    }
  },
  // Redirects for old routes
  {
    path: '/projects',
    redirect: '/#projects'
  },
  {
    path: '/about',
    redirect: '/#about'
  },
  {
    path: '/contact',
    redirect: '/#contact'
  },
  {
    path: '/test',
    name: 'Test',
    component: () => import('@/pages/Test.vue'),
    meta: {
      title: 'Test Page'
    }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else if (to.hash) {
      return {
        el: to.hash,
        behavior: 'smooth'
      }
    } else {
      return { top: 0, behavior: 'smooth' }
    }
  }
})

// Update document title on route change
router.beforeEach((to, _from, next) => {
  const title = to.meta.title as string || 'Sebastian Wagner'
  document.title = title
  next()
})

export default router

