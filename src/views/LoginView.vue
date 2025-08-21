<template>
  <div class="min-h-screen bg-gray-50 flex flex-col">
    <header class="bg-[#002366] text-white px-8 py-4 flex justify-end gap-8 text-sm font-medium">
      <RouterLink to="/" class="hover:underline">Inicio</RouterLink>
      <RouterLink to="/login" class="hover:underline">Login</RouterLink>
    </header>

    <main class="flex-grow flex items-center justify-center p-4">
      <div class="w-full max-w-md bg-white rounded-lg shadow-md overflow-hidden">
        <div class="bg-[#002366] text-white p-6 text-center">
          <h1 class="text-2xl font-bold">Inicio de Sesión</h1>
          <p class="text-blue-100 mt-1">Sistema de Seguridad Vehicular Inteligente</p>
        </div>

        <form @submit.prevent="handleLogin" class="p-6 space-y-6">
          <div>
            <label for="username" class="block text-sm font-medium text-gray-700 mb-1">
              Nombre de usuario
            </label>
            <input
              type="text"
              id="username"
              v-model="form.username"
              required
              class="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              placeholder="Ingresa tu usuario"
            >
          </div>

          <div>
            <label for="password" class="block text-sm font-medium text-gray-700 mb-1">
              Contraseña
            </label>
            <input
              type="password"
              id="password"
              v-model="form.password"
              required
              class="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              placeholder="Ingresa tu contraseña"
            >
          </div>

          <div class="flex items-center justify-between">
            <div class="flex items-center">
              <input
                id="remember-me"
                name="remember-me"
                type="checkbox"
                v-model="form.rememberMe"
                class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              >
              <label for="remember-me" class="ml-2 block text-sm text-gray-700">
                Recordar sesión
              </label>
            </div>

            <RouterLink 
              to="/forgot-password" 
              class="text-sm text-blue-600 hover:text-blue-800 hover:underline"
            >
              ¿Olvidaste tu contraseña?
            </RouterLink>
          </div>

          <div>
            <button
              type="submit"
              class="w-full bg-[#002366] text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition"
              :disabled="loading"
            >
              <span v-if="!loading">Iniciar Sesión</span>
              <span v-else class="flex items-center justify-center">
                <svg class="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Procesando...
              </span>
            </button>
          </div>
        </form>

        <div class="bg-gray-50 px-6 py-4 border-t border-gray-200 text-center">
          <p class="text-sm text-gray-600">
            ¿No tienes una cuenta? 
            <RouterLink 
              to="/register" 
              class="font-medium text-blue-600 hover:text-blue-800 hover:underline"
            >
              Regístrate
            </RouterLink>
          </p>
        </div>
      </div>
    </main>

    <footer class="bg-[#002366] text-white text-center py-4 text-sm">
      © 2025 Intelligent Vehicle Security System (IVSS)
    </footer>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const loading = ref(false);

const form = ref({
  username: '',
  password: '',
  rememberMe: false
});

const handleLogin = async () => {
  loading.value = true;

  try {
    const response = await fetch('http://localhost:8000/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: form.value.username,
        password: form.value.password
      })
    });

    const data = await response.json();

    if (!response.ok) {
      alert(data.message || 'Error en el inicio de sesión');
      loading.value = false;
      return;
    }

    localStorage.setItem('token', data.access_token);
    localStorage.setItem('user', JSON.stringify(data.user));

    if (data.user.tipo === 'Administrador') {
      router.push('/panel_admin');
    } else {
      router.push('/dashboard');
    }

  } catch (err) {
    console.error(err);
    alert('Error de conexión con el servidor');
  }

  loading.value = false;
};
</script>
