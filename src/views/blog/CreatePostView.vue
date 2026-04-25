<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../../plugins/firebase';

const router = useRouter();

const form = ref({
  titulo: '',
  descripcion: '',
  foto: '',
});

const formValid = ref(false);
const loading = ref(false);

const rules = {
  required: (v: string) => !!v || 'Este campo es requerido',
};

const handlePublish = async () => {
  if (!formValid.value) return;
  
  loading.value = true;
  try {
    const postData = {
      ...form.value,
      fecha: new Date()
    };
    
    await addDoc(collection(db, 'blog'), postData);
    router.push('/noticias');
  } catch (error) {
    console.error("Error publicando noticia:", error);
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <v-container class="py-12" fluid>
    <v-row justify="center">
      <v-col cols="12" md="8" lg="6">
        <v-card class="bg-gray-800 text-white border border-premium-500 shadow-2xl rounded-xl" elevation="0">
          <v-card-title class="text-2xl font-bold pa-6 border-b border-gray-700 bg-gray-900 flex items-center">
            <v-icon icon="mdi-shield-crown" color="premium" class="mr-3"></v-icon>
            Escribir Nueva Noticia (Admin)
          </v-card-title>

          <v-card-text class="pa-6">
            <v-form v-model="formValid" @submit.prevent="handlePublish">
              <v-text-field
                v-model="form.titulo"
                :rules="[rules.required]"
                label="Título de la Noticia"
                variant="outlined"
                color="premium"
                bg-color="rgba(15, 23, 42, 0.6)"
                class="mb-2"
                required
              ></v-text-field>

              <v-textarea
                v-model="form.descripcion"
                :rules="[rules.required]"
                label="Contenido / Descripción"
                variant="outlined"
                color="premium"
                bg-color="rgba(15, 23, 42, 0.6)"
                rows="6"
                class="mb-2"
                required
              ></v-textarea>

              <v-text-field
                v-model="form.foto"
                :rules="[rules.required]"
                label="URL de la Foto (ImgBB u otro)"
                variant="outlined"
                color="premium"
                bg-color="rgba(15, 23, 42, 0.6)"
                prepend-inner-icon="mdi-image-outline"
                class="mb-6"
                required
              ></v-text-field>
              
              <div class="flex justify-end">
                <v-btn
                  variant="text"
                  color="gray"
                  class="mr-4 text-none"
                  to="/noticias"
                >
                  Cancelar
                </v-btn>
                <v-btn
                  type="submit"
                  color="premium"
                  :loading="loading"
                  class="text-none font-bold"
                  elevation="4"
                  prepend-icon="mdi-publish"
                >
                  Publicar
                </v-btn>
              </div>
            </v-form>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>
