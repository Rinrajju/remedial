<template>
    <div class="perfil-admin">
        <h1>Perfil del Administrador</h1>
        <div v-if="admin">
            <p><strong>Nombre:</strong> {{ admin.nombre }}</p>
            <p><strong>Email:</strong> {{ admin.email }}</p>
            <p><strong>Rol:</strong> {{ admin.rol }}</p>
        </div>
        <div v-else>
            <p>Cargando información del administrador...</p>
        </div>
    </div>
</template>

<script>
export default {
    name: 'PerfilAdmin',
    data() {
        return {
            admin: null
        }
    },
    mounted() {
        // Simulación de carga de datos del admin
        // Reemplaza esto con tu llamada real a la API
        setTimeout(() => {
            this.admin = {
                nombre: 'Juan Pérez',
                email: 'admin@ejemplo.com',
                rol: 'Administrador'
            }
        }, 1000)
    }
}
</script>

<style scoped>
.perfil-admin {
    max-width: 400px;
    margin: 40px auto;
    padding: 24px;
    border: 1px solid #ccc;
    border-radius: 8px;
    background: #fafafa;
}
</style>