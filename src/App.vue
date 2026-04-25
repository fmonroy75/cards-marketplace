<script setup lang="ts">
import { onMounted } from 'vue';
import { RouterView, RouterLink, useRouter } from 'vue-router';
import { useAuthStore } from './stores/auth';
import AppFooter from './components/AppFooter.vue';

const authStore = useAuthStore();
const router = useRouter();

onMounted(() => {
  authStore.initAuth();
});

const handleLogout = async () => {
  await authStore.logoutUser();
  router.push('/');
};
</script>

<template>
  <v-app class="bg-gray-900 text-white min-h-screen">
    <!-- Navbar -->
    <v-app-bar color="rgba(15, 23, 42, 0.8)" dark elevation="4" class="backdrop-blur-md border-b border-gray-800">
      <template v-slot:prepend>
        <div class="flex items-center space-x-2">
          <v-icon icon="mdi-cards-playing-outline" color="premium" size="large"></v-icon>
          <span class="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-premium-500 to-purple-500">
            PokeMarket
          </span>
        </div>
      </template>

      <v-spacer></v-spacer>

      <div class="hidden md:flex space-x-4 mr-4">
        <RouterLink to="/" class="text-gray-300 hover:text-white hover:text-premium-500 transition-colors">
          Vitrina
        </RouterLink>
        <RouterLink to="/noticias" class="text-gray-300 hover:text-white hover:text-premium-500 transition-colors">
          Noticias
        </RouterLink>
      </div>

      <div v-if="!authStore.loading" class="flex items-center">
        <template v-if="authStore.userProfile">
          <v-btn variant="text" class="mr-2 text-none" to="/publicar-carta">
            <v-icon start icon="mdi-plus-circle-outline"></v-icon> Publicar
          </v-btn>
          <v-btn v-if="authStore.userProfile.tipo_usuario === 'superuser'" variant="text" class="mr-2 text-none" to="/crear-noticia">
            <v-icon start icon="mdi-newspaper-plus"></v-icon> Escribir Blog
          </v-btn>
          <v-menu>
            <template v-slot:activator="{ props }">
              <v-btn color="premium" variant="outlined" v-bind="props" class="text-none">
                <v-icon start icon="mdi-account-circle"></v-icon>
                {{ authStore.userProfile.nickname }}
              </v-btn>
            </template>
            <v-list class="bg-gray-800 text-white border border-gray-700">
              <v-list-item @click="handleLogout">
                <template v-slot:prepend>
                  <v-icon icon="mdi-logout" color="error"></v-icon>
                </template>
                <v-list-item-title class="text-error">Cerrar Sesión</v-list-item-title>
              </v-list-item>
            </v-list>
          </v-menu>
        </template>
        <template v-else>
          <v-btn variant="outlined" color="primary" class="mr-2" to="/login">
            Ingresar
          </v-btn>
          <v-btn color="premium" variant="elevated" to="/registro">
            Registrarse
          </v-btn>
        </template>
      </div>
    </v-app-bar>

    <!-- Main Content -->
    <v-main>
      <RouterView />
    </v-main>

    <!-- Footer -->
    <AppFooter />
  </v-app>
</template>

<style>
/* Estilos globales rápidos */
html, body {
  background-color: #111827; /* gray-900 */
  color: white;
}
.backdrop-blur-md {
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
}
.glow-text {
  text-shadow: 0 0 8px rgba(14, 165, 233, 0.8), 0 0 16px rgba(14, 165, 233, 0.4);
}
.glow-text:hover {
  text-shadow: 0 0 12px rgba(255, 255, 255, 0.9), 0 0 24px rgba(255, 255, 255, 0.5);
}
</style>
