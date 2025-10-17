import { createRouter, createWebHistory} from "vue-router";


export default createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
// src/router/index.ts
routes: [
  { path: '/',                 name: 'splash',          component: () => import('../views/StartScreen.vue') },
  { path: '/login',            name: 'login',           component: () => import('../views/Login.vue') },
  { path: '/signup-redirect',  name: 'signupRedirect',  component: () => import('../views/SignupRedirect.vue') },
  { path: '/home',             name: 'home',            component: () => import('../views/Home.vue') }, 
  { path: '/signup', name: 'signupForm', component: () => import('../views/SignupForm.vue') }
]
})