<template>
  <div class="min-h-screen font-sans bg-white flex flex-col">
    <!-- Header -->
    <header class="bg-blue-500 text-white px-8 py-4 flex justify-end gap-8 text-sm font-medium">
      <RouterLink to="/" class="hover:underline">Inicio</RouterLink>
      <RouterLink to="/about" class="hover:underline">Acerca de</RouterLink>
    </header>

    <!-- Main Content - Ocupa todo el espacio disponible -->
    <main class="flex-grow w-full">
      <!-- Title Section -->
      <div class="text-center py-12 bg-white">
        <h1 class="text-4xl font-bold text-gray-800 mb-2">Seguridad Vehicular Inteligente</h1>
        <p class="text-lg text-gray-600">Protección avanzada para tu vehículo</p>
      </div>

      <!-- Three Column Grid - Ocupa todo el ancho -->
      <div class="grid grid-cols-1 md:grid-cols-3 w-full border-t border-l border-gray-200">
        <!-- Columna 1: Propósito -->
        <div class="border-b border-r border-gray-200 p-6 h-full">
          <h2 class="font-bold text-lg mb-4 text-gray-800">Propósito</h2>
          <p class="text-gray-600">Proporcionar una solución de seguridad avanzada que permita a los propietarios proteger sus vehículos mediante tecnología de monitoreo y prevención en tiempo real.</p>
        </div>

        <!-- Columna 2: Perspectiva -->
        <div class="border-b border-r border-gray-200 p-6 h-full">
          <h2 class="font-bold text-lg mb-4 text-gray-800">Perspectiva del Producto</h2>
          <p class="text-gray-600">Un sistema innovador que integra dispositivos IoT con aplicaciones móviles y wearables para mantener tu vehículo seguro en cualquier momento y lugar.</p>
        </div>

        <!-- Columna 3: Funciones -->
        <div class="border-b border-r border-gray-200 p-6 h-full">
          <h2 class="font-bold text-lg mb-4 text-gray-800">Funciones del Producto</h2>
          <p class="text-gray-600">Monitoreo en tiempo real, alertas instantáneas, control remoto y detección de accesos no autorizados para una seguridad integral.</p>
        </div>
      </div>
    </main>

    <!-- Footer -->
    <footer class="bg-blue-500 text-white text-center py-6 w-full">
      <p>© 2025 Intelligent Vehicle Security System (IVSS)</p>
    </footer>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'
</script>