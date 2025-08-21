<template>
  <div class="min-h-screen flex flex-col bg-white text-white font-sans">
    <div
      v-if="!isLoggedIn"
      class="relative flex justify-end items-center flex-1 py-12 pr-12"
    >
      <div
        class="absolute inset-0 bg-cover bg-center"
        style="background-image: url('src/assets/fondow.jpeg');"
      >
      </div>
      <div class="absolute inset-0 bg-transparent"></div>
      
      <form
        @submit.prevent="login"
        class="bg-black/30 p-8 rounded-lg shadow-lg backdrop-blur-sm"
      >
        <h2 class="text-white text-2xl font-bold mb-6 text-center">
          Inicio de Sesión
        </h2>
        <div class="mb-4">
          <label class="block text-white mb-2" for="email">Correo Electrónico</label>
          <input
            v-model="email" id="email"
            type="email" class="w-full p-2 rounded bg-white text-black focus:outline-none"
            required
          />
        </div>
        <div class="mb-6">
          <label class="block text-white mb-2" for="password">Contraseña</label>
          <div class="relative">
            <input
              v-model="password"
              :type="showPassword ? 'text' : 'password'"
              id="password"
              class="w-full p-2 rounded bg-white text-black focus:outline-none pr-10"
              required
              minlength="4"
            />
            <button
              type="button"
              @click="showPassword = !showPassword"
              class="absolute inset-y-0 right-0 px-3 flex items-center text-gray-600"
              tabindex="-1"
            >
              <span v-if="showPassword">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.477 0 8.268 2.943 9.542 7-1.274 4.057-5.065 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </span>
              <span v-else>
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.477 0-8.268-2.943-9.542-7a9.956 9.956 0 012.293-3.95m1.414-1.414A9.956 9.956 0 0112 5c4.477 0 8.268 2.943 9.542 7a9.956 9.956 0 01-4.043 5.197M15 12a3 3 0 11-6 0 3 3 0 016 0zm-6.364 6.364L19.778 4.222" />
                </svg>
              </span>
            </button>
          </div>
        </div>

    

        <button
          type="submit"
          class="w-full bg-white text-black font-bold py-2 rounded hover:bg-gray-300 transition">
          Entrar
        </button>
        <p v-if="error" class="text-red-400 mt-4 text-center">{{ error }}</p>
        
        <div class="mt-4 text-center">
          <router-link to="/registro" class="text-white text-sm hover:underline mr-4">
            Regístrate
          </router-link>
          <router-link to="/OlvidasteContrasena" class="text-white text-sm hover:underline">
            ¿Olvidaste la contraseña?
          </router-link>
        </div>
      </form>
    </div>
    
    <footer class="bg-[#000000] text-white text-center p-4 w-full">
      <p>sirius © 2025</p>
    </footer>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import http from '@/http-common.js';

const router = useRouter()
const email = ref('')
const password = ref('')
const isLoggedIn = ref(false)
const error = ref('')
const showPassword = ref(false)



async function login() {
  try {
    const response = await http.post('/login', {
      email: email.value,
      password: password.value,
      // 🔹 Envía el valor del checkbox en la petición
      remember: remember.value,
    });

    const token = response.data.access_token;
    const userRole = response.data.user_role;

    localStorage.setItem('authToken', token);

    if (userRole === 'admin') {
      router.push('/PerfilAdmin');
    } else if (userRole === 'user') {
      router.push('/PerfilUser');
    }
    
    error.value = '';
  } catch (err) {
    if (err.response && err.response.status === 401) {
      error.value = 'Usuario o contraseña incorrectos.';
    } else {
      error.value = 'Ocurrió un error. Por favor, inténtalo de nuevo.';
      console.error(err);
    }
  }
}
</script>