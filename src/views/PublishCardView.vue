<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../plugins/firebase';
import { useAuthStore } from '../stores/auth';

const router = useRouter();
const authStore = useAuthStore();

const form = ref({
  name: '',
  set: '',
  condition: 'Near Mint',
  intent: 'Vender',
  price: '',
  image: ''
});

const conditions = ['Mint', 'Near Mint', 'Lightly Played', 'Moderately Played', 'Heavily Played', 'Damaged'];
const intents = ['Vender', 'Cambiar'];

const formValid = ref(false);
const loading = ref(false);

const rules = {
  required: (v: string) => !!v || 'Este campo es requerido',
};

const handlePublish = async () => {
  if (!formValid.value || !authStore.userProfile) return;
  
  loading.value = true;
  try {
    const cardData = {
      ...form.value,
      ownerId: authStore.userProfile.uid,
      owner: authStore.userProfile.nickname,
      ownerPhone: authStore.userProfile.telefono,
      createdAt: new Date()
    };
    
    await addDoc(collection(db, 'cards'), cardData);
    router.push('/');
  } catch (error) {
    console.error("Error publicando carta:", error);
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <v-container class="py-12" fluid>
    <v-row justify="center">
      <v-col cols="12" md="8" lg="6">
        <v-card class="bg-gray-800 text-white border border-gray-700 shadow-2xl rounded-xl" elevation="0">
          <v-card-title class="text-2xl font-bold pa-6 border-b border-gray-700 bg-gray-900 flex items-center">
            <v-icon icon="mdi-plus-circle" color="premium" class="mr-3"></v-icon>
            Publicar Carta
          </v-card-title>

          <v-card-text class="pa-6">
            <v-form v-model="formValid" @submit.prevent="handlePublish">
              <v-row>
                <v-col cols="12" sm="6">
                  <v-text-field
                    v-model="form.name"
                    :rules="[rules.required]"
                    label="Nombre de la Carta"
                    variant="outlined"
                    color="premium"
                    bg-color="rgba(15, 23, 42, 0.6)"
                    required
                  ></v-text-field>
                </v-col>
                <v-col cols="12" sm="6">
                  <v-text-field
                    v-model="form.set"
                    :rules="[rules.required]"
                    label="Expansión / Set"
                    variant="outlined"
                    color="premium"
                    bg-color="rgba(15, 23, 42, 0.6)"
                    required
                  ></v-text-field>
                </v-col>
              </v-row>

              <v-row>
                <v-col cols="12" sm="6">
                  <v-select
                    v-model="form.condition"
                    :items="conditions"
                    :rules="[rules.required]"
                    label="Estado (Condición)"
                    variant="outlined"
                    color="premium"
                    bg-color="rgba(15, 23, 42, 0.6)"
                    required
                  ></v-select>
                </v-col>
                <v-col cols="12" sm="6">
                  <v-select
                    v-model="form.intent"
                    :items="intents"
                    :rules="[rules.required]"
                    label="Intención"
                    variant="outlined"
                    color="premium"
                    bg-color="rgba(15, 23, 42, 0.6)"
                    required
                  ></v-select>
                </v-col>
              </v-row>

              <v-text-field
                v-model="form.price"
                :rules="[rules.required]"
                :label="form.intent === 'Vender' ? 'Precio (ej. $50.00)' : '¿Qué buscas a cambio?'"
                variant="outlined"
                color="premium"
                bg-color="rgba(15, 23, 42, 0.6)"
                class="mt-2"
                required
              ></v-text-field>

              <v-text-field
                v-model="form.image"
                :rules="[rules.required]"
                label="URL de la Imagen (ImgBB u otro)"
                variant="outlined"
                color="premium"
                bg-color="rgba(15, 23, 42, 0.6)"
                prepend-inner-icon="mdi-image-outline"
                class="mt-2"
                required
              ></v-text-field>
              
              <div class="mt-6 flex justify-end">
                <v-btn
                  variant="text"
                  color="gray"
                  class="mr-4 text-none"
                  to="/"
                >
                  Cancelar
                </v-btn>
                <v-btn
                  type="submit"
                  color="premium"
                  :loading="loading"
                  class="text-none font-bold"
                  elevation="4"
                >
                  Publicar Carta
                </v-btn>
              </div>
            </v-form>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>
