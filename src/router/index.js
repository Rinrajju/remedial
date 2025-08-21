import { createRouter, createWebHistory } from 'vue-router'
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'inicio',
      component: () => import('@/views/InicioView.vue')},
      
 {
    path: '/Registro',
    name: 'Registro',
    component: () => import('@/views/RegistroView.vue')},
    {
    path: '/OlvidasteContrasena',
    name: 'OlvidasteContrasena',
    component: () => import('@/views/OlvidasteContraView.vue')},
    {

    
      path: '/PerfilAdmin',
      component: () => import('@/views/AdminView.vue'),
      meta: { requiresAuth: true },
      children: [
        { path: 'EditarInformacion', component: () => import('@/views/AdminInfoView.vue') },
        { path: 'perfil', component: () => import('@/views/AdminPerfilView.vue') }
      ]
    },
    {
      path: '/PerfilUser',
      component: () => import('@/views/UsuView.vue'),
      meta: { requiresAuth: true },
      children: [
        { path: 'EditarInformacion', component: () => import('@/views/UsuInfoView.vue') },
        { path: 'Perfil', component: () => import('@/views/UsuPerfilView.vue') },
        ]
    }
  ]
})

export default router
