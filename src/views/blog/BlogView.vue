<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { collection, query, orderBy, getDocs } from 'firebase/firestore';
import { db } from '../../plugins/firebase';

interface BlogPost {
  id: string;
  titulo: string;
  descripcion: string;
  foto: string;
  fecha: any;
}

const posts = ref<BlogPost[]>([]);
const loading = ref(true);

const fetchPosts = async () => {
  try {
    const q = query(collection(db, 'blog'), orderBy('fecha', 'desc'));
    const querySnapshot = await getDocs(q);
    posts.value = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as BlogPost[];
  } catch (error) {
    console.error("Error cargando noticias:", error);
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  fetchPosts();
});

const formatDate = (timestamp: any) => {
  if (!timestamp) return '';
  const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
  return new Intl.DateTimeFormat('es-ES', { dateStyle: 'long' }).format(date);
};
</script>

<template>
  <v-container class="py-12 max-w-7xl mx-auto">
    <div class="text-center mb-12">
      <h1 class="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-premium-500 to-purple-500 mb-4">
        Noticias y Novedades
      </h1>
      <p class="text-xl text-gray-400">Mantente al día con lo último del mundo TCG</p>
    </div>

    <div v-if="loading" class="flex justify-center items-center py-20">
      <v-progress-circular indeterminate color="premium" size="64"></v-progress-circular>
    </div>

    <div v-else-if="posts.length === 0" class="text-center py-20 text-gray-500">
      <v-icon icon="mdi-newspaper-variant-outline" size="100" class="mb-4 opacity-50"></v-icon>
      <h2 class="text-2xl">Aún no hay noticias publicadas</h2>
    </div>

    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      <v-card
        v-for="post in posts"
        :key="post.id"
        class="bg-gray-800 border border-gray-700 hover:border-premium-500 transition-all duration-300 rounded-xl overflow-hidden flex flex-col"
        elevation="0"
      >
        <v-img
          :src="post.foto"
          height="250"
          cover
          class="bg-gray-900"
        >
          <template v-slot:placeholder>
            <div class="d-flex align-center justify-center fill-height bg-gray-900">
              <v-progress-circular color="premium" indeterminate></v-progress-circular>
            </div>
          </template>
        </v-img>

        <v-card-text class="flex-grow-1 pa-6">
          <div class="text-premium-500 text-sm font-semibold mb-2">
            <v-icon icon="mdi-calendar" size="small" class="mr-1"></v-icon>
            {{ formatDate(post.fecha) }}
          </div>
          <h2 class="text-2xl font-bold text-white mb-4 line-clamp-2">{{ post.titulo }}</h2>
          <p class="text-gray-400 line-clamp-4">{{ post.descripcion }}</p>
        </v-card-text>

        <v-card-actions class="pa-6 pt-0">
          <v-btn color="premium" variant="text" class="text-none font-bold px-0">
            Leer más <v-icon icon="mdi-arrow-right" class="ml-2"></v-icon>
          </v-btn>
        </v-card-actions>
      </v-card>
    </div>
  </v-container>
</template>
