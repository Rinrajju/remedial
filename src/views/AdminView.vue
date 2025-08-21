<template>
  <div class="min-h-screen bg-gray-100 flex">
    <aside class="w-64 bg-black text-white shadow-md">
      <div class="p-6 border-b border-red-600">
        <h2 class="text-xl font-semibold"></h2>
      </div>
      <nav class="p-4">
        <RouterLink
          v-for="item in menuItems"
          :key="item.path"
          :to="item.path"
          class="flex items-center p-3 rounded-lg mb-2 transition"
          :class="{
            'bg-red-600': $route.path === item.path,
            'hover:bg-red-700': $route.path !== item.path
          }"
        >
          <span>{{ item.title }}</span>
        </RouterLink>
        <button
          @click="handleLogout"
          class="w-full flex items-center p-3 rounded-lg mb-2 hover:bg-red-700 transition text-left"
        >
          <span>Cerrar Sesión</span>
        </button>
      </nav>
    </aside>
    <main class="flex-1 overflow-y-auto">
      <header class="bg-white shadow-sm">
        <div class="flex justify-between items-center p-4">
          <h1 class="text-xl font-semibold text-gray-800">{{ currentRouteTitle }}</h1>
          <div class="flex items-center space-x-4">
            <span v-if="user.name" class="text-sm text-gray-600">Bienvenido(a), {{ user.name }}</span>
            <div class="relative">
              <button @click="toggleUserMenu" class="flex items-center space-x-2 focus:outline-none">
                <div class="w-8 h-8 rounded-full bg-red-500 flex items-center justify-center text-white">
                  {{ userInitials }}
                </div>
              </button>
              <div v-if="showUserMenu" class="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-10">
                <RouterLink
                  to="/PerfilUser/Perfil"
                  class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  Mi perfil
                </RouterLink>
                <button
                  @click="handleLogout"
                  class="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  Cerrar sesión
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>
      <div class="p-6">
        <router-view :user="user" :fines="fines" />
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useRouter, useRoute, RouterLink } from 'vue-router'

const router = useRouter()
const route = useRoute()

// Datos de usuario simulados
const user = ref({
  name: 'Usuario Ejemplo'
})

// Datos de multas simuladas
const fines = ref([
  {
    id: 1,
    date: '2025-08-15',
    reason: 'Exceso de velocidad',
    amount: 1200,
    status: 'Pendiente'
  },
  {
    id: 2,
    date: '2025-07-10',
    reason: 'Estacionamiento prohibido',
    amount: 800,
    status: 'Pagada'
  }
])

const menuItems = [
  { title: 'Mis Multas', path: '/PerfilUser/Notificaciones' },
];
const showUserMenu = ref(false)
const toggleUserMenu = () => {
  showUserMenu.value = !showUserMenu.value
}

// Usa la propiedad 'name' del objeto 'user'
const userInitials = computed(() => {
  if (user.value.name) {
    return user.value.name.split(' ').map(n => n[0]).join('').toUpperCase()
  }
  return ''; // Devuelve una cadena vacía si no hay nombre para evitar errores
})

const currentRouteTitle = computed(() => {
  const item = menuItems.find(item => item.path === route.path)
  return item ? item.title : 'Panel de Usuario'
})

// Lógica de cierre de sesión simulada
function handleLogout() {
  console.log("Cierre de sesión simulado.");
  router.push('/');
}

// Cierra el menú de usuario si se hace clic fuera
const handleClickOutside = (event) => {
  if (!event.target.closest('.relative')) {
    showUserMenu.value = false
  }
}
watch(showUserMenu, (val) => {
  if (val) {
    document.addEventListener('click', handleClickOutside)
  } else {
    document.removeEventListener('click', handleClickOutside)
  }
})
</script>