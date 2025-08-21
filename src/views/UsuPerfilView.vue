<template>
  <div class="max-w-md mx-auto p-6 bg-white rounded-lg shadow">
    <h2 class="text-2xl font-bold mb-6 text-center">Mi Perfil</h2>

    <div v-if="loading" class="text-center text-gray-500">
      Cargando datos del perfil...
    </div>

    <div v-else-if="error" class="text-center text-red-500">
      {{ error }}
    </div>

    <div v-else class="space-y-4">
      <div class="flex justify-between border-b pb-2">
        <span class="font-semibold text-gray-700">Nombre:</span>
        <span class="text-gray-900">{{ perfil.name }}</span>
      </div>

      <div class="flex justify-between border-b pb-2">
        <span class="font-semibold text-gray-700">Email:</span>
        <span class="text-gray-900">{{ perfil.email }}</span>
      </div>

      <div class="flex justify-between border-b pb-2">
        <span class="font-semibold text-gray-700">Rol:</span>
        <span class="text-gray-900">{{ perfil.role }}</span>
      </div>

      <div class="flex justify-between border-b pb-2">
        <span class="font-semibold text-gray-700">Fecha de Registro:</span>
        <span class="text-gray-900">{{ perfil.created_at }}</span>
      </div>
    </div>

    <div class="mt-8 border-t pt-6">
      <h3 class="text-xl font-bold mb-4 text-center text-gray-800">Cambiar Contraseña</h3>
      <form @submit.prevent="changePassword" class="space-y-4">
        <div>
          <label class="block text-gray-700 font-semibold mb-1" for="current_password">Contraseña Actual</label>
          <input
            v-model="passwordForm.current_password"
            type="password"
            id="current_password"
            class="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
            required
          />
        </div>
        <div>
          <label class="block text-gray-700 font-semibold mb-1" for="new_password">Nueva Contraseña</label>
          <input
            v-model="passwordForm.new_password"
            type="password"
            id="new_password"
            class="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
            required
            minlength="8"
          />
        </div>
        <div>
          <label class="block text-gray-700 font-semibold mb-1" for="new_password_confirmation">Confirmar Nueva Contraseña</label>
          <input
            v-model="passwordForm.new_password_confirmation"
            type="password"
            id="new_password_confirmation"
            class="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
            required
            minlength="8"
          />
        </div>
        <button
          type="submit"
          class="w-full bg-red-600 text-white font-bold py-2 rounded hover:bg-red-700 transition"
        >
          Actualizar Contraseña
        </button>
      </form>
      <p v-if="passwordMessage" class="mt-4 text-center" :class="{'text-green-500': passwordSuccess, 'text-red-500': !passwordSuccess}">
        {{ passwordMessage }}
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import http from "@/http-common.js";
import { useRouter } from 'vue-router';

const router = useRouter();
const perfil = ref({});
const loading = ref(true);
const error = ref(null);

const passwordForm = ref({
  current_password: '',
  new_password: '',
  new_password_confirmation: ''
});
const passwordMessage = ref('');
const passwordSuccess = ref(false);

async function fetchUserProfile() {
  try {
    const response = await http.get('/user');
    perfil.value = response.data;
  } catch (err) {
    if (err.response && err.response.status === 401) {
      error.value = "No estás autenticado. Por favor, inicia sesión.";
      localStorage.removeItem('authToken');
      localStorage.removeItem('userRole');
      router.push('/inicio');
    } else {
      error.value = "Hubo un error al cargar el perfil. Intenta de nuevo más tarde.";
      console.error(err);
    }
  } finally {
    loading.value = false;
  }
}

async function changePassword() {
  passwordMessage.value = '';
  try {
    const response = await http.post('/password/change', passwordForm.value);
    
    passwordMessage.value = response.data.message;
    passwordSuccess.value = true;
    
    passwordForm.value.current_password = '';
    passwordForm.value.new_password = '';
    passwordForm.value.new_password_confirmation = '';

  } catch (err) {
    if (err.response && err.response.data) {
      passwordMessage.value = err.response.data.message || 'Error al cambiar la contraseña.';
      if (err.response.data.errors) {
        const errors = Object.values(err.response.data.errors).flat();
        passwordMessage.value = errors.join(' ');
      }
    } else {
      passwordMessage.value = 'Ocurrió un error inesperado. Inténtalo de nuevo.';
    }
    passwordSuccess.value = false;
  }
}

onMounted(() => {
  fetchUserProfile();
});
</script>