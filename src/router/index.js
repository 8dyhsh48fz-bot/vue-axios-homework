import { createRouter, createWebHistory } from 'vue-router'
import UserSearchView from '../views/UserSearchView.vue'
import UserListView from '../views/UserListView.vue'

const routes = [
  { path: '/', redirect: '/search' },
  { path: '/search', name: 'search', component: UserSearchView },
  { path: '/users', name: 'users', component: UserListView }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
