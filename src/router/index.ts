import { createRouter, createWebHistory } from 'vue-router'
import UsersView from '@/views/UsersView.vue'
import PostsView from '@/views/PostsView.vue'

const routes = [
  {
    path: '/',
    redirect: '/users',
  },
  {
    path: '/users',
    name: 'users',
    component: UsersView,
  },
  {
    path: '/posts',
    name: 'posts',
    component: PostsView,
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
