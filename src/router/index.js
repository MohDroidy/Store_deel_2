import { createRouter, createWebHistory } from 'vue-router'
import { routes as groceryRoutes } from '../domains/groceries/routes.js'

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    ...groceryRoutes,
  ],
})
