<template>
  <div class="min-h-screen bg-gray-100 flex items-center justify-center">
    <div class="bg-white shadow-lg rounded-lg p-6 w-full max-w-lg">
      <h2 class="text-2xl font-bold text-center mb-6 text-gray-800">👨‍💼 Perfil de Administrador</h2>
      
      <div class="space-y-4">
        <div>
          <label class="block text-gray-700 font-medium">Nombre:</label>
          <p class="text-gray-600">{{ admin.nombre }}</p>
        </div>

        <div>
          <label class="block text-gray-700 font-medium">Correo:</label>
          <p class="text-gray-600">{{ admin.email }}</p>
        </div>

        <div>
          <label class="block text-gray-700 font-medium">Rol:</label>
          <p class="text-gray-600">{{ admin.rol }}</p>
        </div>

        <div>
          <label class="block text-gray-700 font-medium">Permisos:</label>
          <ul class="list-disc pl-5 text-gray-600">
            <li v-for="permiso in admin.permisos" :key="permiso">{{ permiso }}</li>
          </ul>
        </div>
      </div>

      <!-- Botón -->
      <div class="mt-6 text-center">
        <button
          class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
          @click="editarAdmin"
        >
          Editar Perfil
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";

// Datos de ejemplo de administrador
const admin = ref({
  nombre: "Carlos Ramírez",
  email: "carlos.admin@empresa.com",
  rol: "Administrador",
  permisos: [
    "Gestionar usuarios",
    "Acceder a reportes",
    "Configurar sistema",
    "Supervisar roles"
  ]
});

const editarAdmin = () => {
  alert("Función para editar administrador ");
};
</script>

<style scoped>
</style>
