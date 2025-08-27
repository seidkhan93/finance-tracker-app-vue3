import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import firebase from "firebase/compat/app";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
      meta: {
        layout: 'main',
        auth: true,
        title: 'Главная страница'
      }
    },
    {
      path: '/login',
      name: 'login',
      meta: {layout: 'auth', title: 'Вход'},
      component: () => import('@/views/Login.vue')
    },
    {
      path: '/register',
      name: 'register',
      meta: {layout: 'auth', title: 'Регистрация'},
      component: () => import('@/views/Register.vue')
    },
    {
      path: '/categories',
      name: 'categories',
      meta: {layout: 'main', auth: true, title: 'Категории'},
      component: () => import('@/views/Categories.vue')
    },
    {
      path: '/detail/:id',
      name: 'detail',
      meta: {layout: 'main', auth: true, title: 'Просмотр записи'},
      component: () => import('@/views/Detail.vue')
    },
    {
      path: '/history',
      name: 'history',
      meta: {layout: 'main', auth: true, title: 'История'},
      component: () => import('@/views/History.vue')
    },
    {
      path: '/planning',
      name: 'planning',
      meta: {layout: 'main', auth: true, title: 'Планирование'},
      component: () => import('@/views/Planning.vue')
    },
    {
      path: '/profile',
      name: 'profile',
      meta: {layout: 'main', auth: true, title: 'Профайл'},
      component: () => import('@/views/Profile.vue')
    },
    {
      path: '/record',
      name: 'record',
      meta: {layout: 'main', auth: true, title: 'Новая запись'},
      component: () => import('@/views/Record.vue')
    }
  ]
})

router.beforeEach((to, from, next) => {
  document.title = to.meta.title
  const requireAuth = to.meta.auth;
  const isAuthlayout = to.meta.layout === 'auth'
  const currentUser = firebase.auth().currentUser
  if(requireAuth && !currentUser) {
    next('/login?message=login')
  } else if(!requireAuth && currentUser && isAuthlayout){
      next('/')
  } else{
    next()
  }
})

export default router
