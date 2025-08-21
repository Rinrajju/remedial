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
        @submit.prevent="sendVerificationCode"
        class="bg-black/30 p-8 rounded-lg shadow-lg backdrop-blur-sm"
      >
        <h2 class="text-white text-2xl font-bold mb-6 text-center">
          Verificación de Acceso
        </h2>
        <div class="mb-4">
          <p class="text-white text-sm mb-4">
            Ingresa tu correo electrónico para enviarte un código de verificación de acceso.
          </p>
          <label class="block text-white mb-2" for="entryEmail">Correo Electrónico</label>
          <input
            v-model="entryEmail"
            id="entryEmail"
            type="email"
            class="w-full p-2 rounded bg-white text-black focus:outline-none"
            required
          />
        </div>
        <button
          type="submit"
          class="w-full bg-white text-black font-bold py-2 rounded hover:bg-gray-300 transition"
        >
          Enviar Código de Verificación
        </button>
        <p v-if="message" class="text-green-400 mt-4 text-center">{{ message }}</p>
        <p v-if="error" class="text-red-400 mt-4 text-center">{{ error }}</p>

        <div class="mt-4 text-center">
          <router-link to="/" class="text-white text-sm hover:underline">
            Volver al inicio de sesión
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
import { ref } from 'vue';

const entryEmail = ref(''); // Cambiado a entryEmail para mayor claridad
const message = ref('');
const error = ref('');

const isLoggedIn = ref(false); // Placeholder, ajusta según tu lógica real

async function sendVerificationCode() { // Renombrado de resetPassword a sendVerificationCode
  if (!entryEmail.value) {
    error.value = 'ingresa tu correo electrónico.';
    return;
  }

  // Limpia mensajes anteriores
  message.value = '';
  error.value = '';

  try {
    
    const response = await fetch('/api/send-entry-code', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email: entryEmail.value }), // Usa entryEmail aquí
    });

    const data = await response.json();

    if (response.ok) {
      message.value = data.message;
      //  Aquí, podrías establecer una variable de estado (ej. showCodeInput = true)
      // para mostrar un nuevo campo donde el usuario ingrese el código que recibió.
    } else {
      error.value = data.message;
    }

  } catch (err) {
    console.error('Error al enviar el código de verificación:', err);
    error.value = 'Ocurrió un error inesperado. Por favor, inténtalo de nuevo.';
  }
}
</script>