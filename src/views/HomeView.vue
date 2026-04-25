<script setup lang="ts">
import { ref } from 'vue';

const sampleCards = ref([
  {
    id: 1,
    name: 'Charizard (Holo)',
    set: 'Base Set',
    condition: 'Near Mint',
    intent: 'Vender',
    price: '$150.00',
    image: 'https://images.pokemontcg.io/base1/4_hires.png',
    owner: 'AshKetchum99'
  },
  {
    id: 2,
    name: 'Pikachu',
    set: 'Jungle',
    condition: 'Lightly Played',
    intent: 'Cambiar',
    price: 'Busco Gengar',
    image: 'https://images.pokemontcg.io/base1/58_hires.png',
    owner: 'MistyWater'
  },
  {
    id: 3,
    name: 'Mewtwo',
    set: 'Base Set',
    condition: 'Mint',
    intent: 'Vender',
    price: '$85.00',
    image: 'https://images.pokemontcg.io/base1/10_hires.png',
    owner: 'GaryOak'
  },
  {
    id: 4,
    name: 'Blastoise',
    set: 'Base Set',
    condition: 'Moderately Played',
    intent: 'Vender',
    price: '$60.00',
    image: 'https://images.pokemontcg.io/base1/2_hires.png',
    owner: 'BrockRock'
  }
]);
</script>

<template>
  <div class="home-container">
    <!-- Hero Section -->
    <section class="relative py-20 px-4 text-center overflow-hidden">
      <div class="absolute inset-0 z-0">
        <div class="absolute inset-0 bg-gradient-to-b from-blue-900/40 to-gray-900"></div>
        <div class="bg-[url('https://images.unsplash.com/photo-1613771404721-1f92d799e49f?q=80&w=2069&auto=format&fit=crop')] bg-cover bg-center opacity-20 w-full h-full animate-pulse-slow"></div>
      </div>
      
      <div class="relative z-10 max-w-4xl mx-auto">
        <h1 class="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight">
          La Vitrina Definitiva para <span class="text-transparent bg-clip-text bg-gradient-to-r from-premium-500 to-yellow-400">Coleccionistas</span>
        </h1>
        <p class="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
          Compra, vende e intercambia tus cartas repetidas con otros jugadores de forma segura y directa por WhatsApp.
        </p>
        <div class="flex justify-center space-x-4">
          <v-btn color="premium" size="x-large" class="text-none" elevation="8" to="/registro">
            <v-icon start icon="mdi-rocket"></v-icon> Empezar a Intercambiar
          </v-btn>
          <v-btn variant="outlined" color="white" size="x-large" class="text-none">
            Ver Colecciones
          </v-btn>
        </div>
      </div>
    </section>

    <!-- Vitrina de Cartas (Grid) -->
    <section class="py-16 px-4 md:px-8 max-w-7xl mx-auto">
      <div class="flex justify-between items-end mb-10 border-b border-gray-800 pb-4">
        <div>
          <h2 class="text-3xl font-bold flex items-center">
            <v-icon icon="mdi-fire" color="orange" class="mr-2"></v-icon> 
            Cartas Destacadas
          </h2>
          <p class="text-gray-400 mt-2">Encuentra esa carta que te falta para completar tu mazo.</p>
        </div>
        <v-btn variant="text" color="premium" append-icon="mdi-arrow-right">Ver todas</v-btn>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <v-card
          v-for="card in sampleCards"
          :key="card.id"
          class="bg-gray-800 border border-gray-700 hover:border-premium-500 transition-all duration-300 transform hover:-translate-y-2 group rounded-xl overflow-hidden shadow-xl"
          elevation="0"
        >
          <div class="relative pt-6 px-6 pb-4 flex justify-center bg-gradient-to-b from-gray-700/50 to-transparent">
            <!-- Etiqueta de Intención -->
            <v-chip 
              :color="card.intent === 'Vender' ? 'green' : 'purple'"
              size="small"
              class="absolute top-4 right-4 font-bold uppercase tracking-wider text-xs"
            >
              {{ card.intent }}
            </v-chip>
            
            <v-img
              :src="card.image"
              height="280"
              class="rounded-lg shadow-lg group-hover:scale-105 transition-transform duration-500 card-image"
              cover
            >
              <template v-slot:placeholder>
                <div class="d-flex align-center justify-center fill-height bg-gray-900">
                  <v-progress-circular color="premium" indeterminate></v-progress-circular>
                </div>
              </template>
            </v-img>
          </div>

          <v-card-text class="pt-2">
            <div class="text-xs text-gray-400 mb-1 flex justify-between">
              <span>{{ card.set }}</span>
              <span class="text-premium-500">{{ card.condition }}</span>
            </div>
            <h3 class="text-xl font-bold text-white mb-2 truncate">{{ card.name }}</h3>
            
            <div class="flex items-center justify-between mt-4">
              <div class="text-lg font-bold text-green-400">
                {{ card.price }}
              </div>
              <div class="flex items-center text-xs text-gray-400">
                <v-icon icon="mdi-account" size="small" class="mr-1"></v-icon>
                {{ card.owner }}
              </div>
            </div>
          </v-card-text>

          <v-divider class="border-gray-700"></v-divider>

          <v-card-actions class="pa-4">
            <v-btn block color="premium" variant="flat" class="text-none font-bold">
              <v-icon start icon="mdi-whatsapp"></v-icon> Contactar
            </v-btn>
          </v-card-actions>
        </v-card>
      </div>
    </section>
  </div>
</template>

<style scoped>
.animate-pulse-slow {
  animation: pulse 8s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

.card-image {
  filter: drop-shadow(0 0 10px rgba(0,0,0,0.5));
}

.group:hover .card-image {
  filter: drop-shadow(0 0 20px rgba(14, 165, 233, 0.4));
}

@keyframes pulse {
  0%, 100% { opacity: 0.2; }
  50% { opacity: 0.4; }
}
</style>
