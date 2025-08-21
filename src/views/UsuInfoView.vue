<template>
  <div class="max-w-md mx-auto p-6 bg-white rounded-lg shadow">
    <h2 class="text-2xl font-bold mb-6 text-center">Editar Perfil</h2>

    <form @submit.prevent="guardarCambios">
      <!-- Nombre -->
      <div class="mb-4">
        <label class="block text-gray-700 mb-2" for="nombre">Nombre</label>
        <input
          v-model="perfil.nombre"
          id="nombre"
          type="text"
          class="w-full p-2 border rounded focus:outline-none focus:ring focus:ring-blue-300"
          required
        />
      </div>

      <!-- Email -->
      <div class="mb-4">
        <label class="block text-gray-700 mb-2" for="email">Email</label>
        <input
          v-model="perfil.email"
          id="email"
          type="email"
          class="w-full p-2 border rounded focus:outline-none focus:ring focus:ring-blue-300"
          required
        />
      </div>

      <!-- Contraseña -->
      <div class="mb-4">
        <label class="block text-gray-700 mb-2" for="password">Nueva Contraseña</label>
        <input
          v-model="perfil.password"
          id="password"
          type="password"
          class="w-full p-2 border rounded focus:outline-none focus:ring focus:ring-blue-300"
          minlength="4"
        />
      </div>

      <!-- Botón -->
      <button
        type="submit"
        class="w-full bg-blue-600 text-white font-bold py-2 rounded hover:bg-blue-700 transition"
      >
        Guardar Cambios
      </button>
    </form>

    <!-- Mensaje -->
    <p v-if="mensaje" class="mt-4 text-center text-green-600 font-semibold">
      {{ mensaje }}
    </p>
  </div>
</template>

<script setup>
import { ref } from "vue"

// Simulación de datos del usuario actual (en la práctica, vendrían de tu API o store)
const perfil = ref({
  nombre: "",
  email: "",
  password: ""
})

const mensaje = ref("")

function guardarCambios() {
  // Aquí llamarías a tu API para actualizar el perfil del usuario
  // Ejemplo: await fetch('/api/usuario/update', { method: 'POST', body: JSON.stringify(perfil.value) })

  console.log("Perfil actualizado:", perfil.value)
  mensaje.value = "Actualizado correctamente "

  // Vaciar la contraseña por seguridad
  perfil.value.password = ""
}
</script>
