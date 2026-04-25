<script setup lang="ts">
import { RouterView, RouterLink } from 'vue-router'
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

      <v-btn variant="outlined" color="primary" class="mr-2" to="/login">
        Ingresar
      </v-btn>
      <v-btn color="premium" variant="elevated" to="/registro">
        Registrarse
      </v-btn>
    </v-app-bar>

    <!-- Main Content -->
    <v-main>
      <RouterView />
    </v-main>

    <!-- Footer -->
    <v-footer color="rgba(15, 23, 42, 0.9)" class="text-center flex flex-col py-6 border-t border-gray-800 mt-12">
      <div class="text-gray-400 mb-2">
        <v-icon icon="mdi-cards-playing-outline" class="mr-2"></v-icon>
        PokeMarket TCG &copy; {{ new Date().getFullYear() }}
      </div>
      <div class="text-xs text-gray-600">
        Plataforma para coleccionistas. Las imágenes de cartas son propiedad de sus respectivos dueños.
      </div>
    </v-footer>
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
</style>
