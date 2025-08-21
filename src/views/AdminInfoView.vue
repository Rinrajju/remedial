<template>
  <div class="max-w-3xl mx-auto">
    <h2 class="text-2xl font-semibold text-gray-800 mb-6">Modificar Mis Datos</h2>

    <div v-if="successMessage" class="mb-6 p-4 bg-green-100 text-green-700 rounded-md">
      {{ successMessage }}
    </div>
    <div v-if="errorMessage" class="mb-6 p-4 bg-red-100 text-red-700 rounded-md">
      {{ errorMessage }}
    </div>

    <div class="bg-white shadow-md rounded-lg p-6 mb-8">
      <h3 class="text-lg font-medium text-gray-800 mb-4">Datos Personales</h3>
      
      <form @submit.prevent="savePersonalData" class="space-y-4">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label for="nombre" class="block text-sm font-medium text-gray-700 mb-1">Nombre(s) *</label>
            <input
              type="text"
              id="nombre"
              v-model="userData.nombre_usuario.nombre"
              required
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              :class="{ 'border-red-500': errors.nombre }"
            >
            <p v-if="errors.nombre" class="mt-1 text-sm text-red-600">{{ errors.nombre }}</p>
          </div>

          <div>
            <label for="ap_pat" class="block text-sm font-medium text-gray-700 mb-1">Apellido Paterno</label>
            <input
              type="text"
              id="ap_pat"
              v-model="userData.nombre_usuario.ap_pat"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            >
          </div>

          <div>
            <label for="ap_mat" class="block text-sm font-medium text-gray-700 mb-1">Apellido Materno</label>
            <input
              type="text"
              id="ap_mat"
              v-model="userData.nombre_usuario.ap_mat"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            >
          </div>
        </div>

        <div class="flex justify-end pt-2">
          <button
            type="submit"
            :disabled="savingPersonalData"
            class="px-4 py-2 bg-[#002366] text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span v-if="!savingPersonalData">Guardar Datos Personales</span>
            <span v-else class="flex items-center justify-center">
              <svg class="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Guardando...
            </span>
          </button>
        </div>
      </form>
    </div>

    <div class="bg-white shadow-md rounded-lg p-6 mb-8">
      <h3 class="text-lg font-medium text-gray-800 mb-4">Credenciales de Acceso</h3>
      
      <form @submit.prevent="saveCredentials" class="space-y-4">
        <div>
          <label for="usuario" class="block text-sm font-medium text-gray-700 mb-1">Nombre de Usuario *</label>
          <input
            type="text"
            id="usuario"
            v-model="userData.credenciales.usuario"
            required
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            :class="{ 'border-red-500': errors.usuario }"
          >
          <p v-if="errors.usuario" class="mt-1 text-sm text-red-600">{{ errors.usuario }}</p>
        </div>

        <div>
          <label for="currentPassword" class="block text-sm font-medium text-gray-700 mb-1">Contraseña Actual *</label>
          <div class="relative">
            <input
              :type="showCurrentPassword ? 'text' : 'password'"
              id="currentPassword"
              v-model="passwordData.currentPassword"
              required
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"