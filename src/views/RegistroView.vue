<template>
  <div class="min-h-screen flex flex-col bg-white text-white font-sans">
    <div
      v-if="!isLoggedIn"
      class="relative flex justify-end items-center flex-1 py-12 pr-12"
    >
      <div
        class="absolute inset-0 bg-cover bg-center"
        style="background-image: url('src/assets/fondow.jpeg');"
      ></div>
      <div class="absolute inset-0 bg-transparent"></div>

      <form
        @submit.prevent="register"
        class="bg-black/30 p-8 rounded-lg shadow-lg backdrop-blur-sm"
      >
        <h2 class="text-white text-2xl font-bold mb-6 text-center">
          Registro de Usuario
        </h2>
        <div class="mb-4">
          <label class="block text-white mb-2" for="newUsername">Nombre de Usuario</label>
          <input
            v-model="newUsername"
            id="newUsername"
            type="text"
            class="w-full p-2 rounded bg-white text-black focus:outline-none"
            required
            minlength="4"
          />
        </div>
        <div class="mb-4">
          <label class="block text-white mb-2" for="email">Correo Electrónico</label>
          <input
            v-model="email"
            id="email"
            type="email"
            class="w-full p-2 rounded bg-white text-black focus:outline-none"
            required
          />
          <p v-if="successMessage" class="text-green-400 mt-2 text-center">{{ successMessage }}</p>
        </div>
        <div class="mb-6">
          <label class="block text-white mb-2" for="newPassword">Contraseña</label>
          <div class="relative">
            <input
              v-model="newPassword"
              :type="showPassword ? 'text' : 'password'"
              id="newPassword"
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
          class="w-full bg-white text-black font-bold py-2 rounded hover:bg-gray-300 transition"
        >
          Registrarse
        </button>
        <p v-if="error" class="text-red-400 mt-4 text-center">{{ error }}</p>

        <div class="mt-4 text-center">
          <router-link to="/" class="text-white text-sm hover:underline">
            ¿Ya tienes una cuenta? Inicia sesión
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
const newUsername = ref('')
const email = ref('')
const newPassword = ref('')
const error = ref('')
const showPassword = ref(false)
const successMessage = ref('') // 👈 NUEVA VARIABLE

async function register() {
  try {
    // Limpiar mensajes previos
    error.value = '';
    successMessage.value = '';

    if (newUsername.value.length < 4 || newPassword.value.length < 4) {
      error.value = 'El nombre de usuario y la contraseña deben tener al menos 4 caracteres';
      return;
    }

    const response = await http.post('/register', {
      name: newUsername.value,
      email: email.value,
      password: newPassword.value,
    });
    
    if (response.status === 201 || response.status === 200) {
      // 1. Asigna el mensaje de éxito a la nueva variable
      successMessage.value = 'Registro exitoso. Serás redirigido al inicio de sesión.';
      
      // 2. Espera unos segundos y luego redirige al login
      setTimeout(() => {
        router.push('/');
      }, 3000); // 👈 Redirige después de 3 segundos
    }
  } catch (err) {
    if (err.response) {
      if (err.response.status === 422) {
        error.value = err.response.data.message || 'Error de validación. Revisa los datos.';
      } else {
        error.value = 'Ocurrió un error. Por favor, inténtalo de nuevo.';
      }
    } else {
      error.value = 'Ocurrió un error de red. Intenta más tarde.';
    }
    console.error(err);
  }
}
</script>