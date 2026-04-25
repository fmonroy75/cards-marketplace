<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../../stores/auth';

const router = useRouter();
const authStore = useAuthStore();

const email = ref('');
const password = ref('');
const showPassword = ref(false);
const formValid = ref(false);

const rules = {
  required: (v: string) => !!v || 'Este campo es requerido',
  email: (v: string) => /.+@.+\..+/.test(v) || 'Ingresa un correo válido'
};

const handleLogin = async () => {
  if (!formValid.value) return;
  
  try {
    await authStore.loginUser(email.value, password.value);
    router.push('/');
  } catch (error) {
    // El error ya se guarda en authStore.error, lo mostramos en el template
    console.error(error);
  }
};
</script>

<template>
  <v-container class="fill-height bg-gray-900" fluid>
    <v-row align="center" justify="center">
      <v-col cols="12" sm="8" md="6" lg="4">
        <v-card class="bg-gray-800 text-white border border-gray-700 pa-6 shadow-2xl rounded-xl" elevation="0">
          <div class="text-center mb-8">
            <v-icon icon="mdi-cards-playing-outline" color="premium" size="x-large" class="mb-4"></v-icon>
            <h1 class="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-premium-500 to-purple-500">
              Bienvenido de vuelta
            </h1>
            <p class="text-gray-400 mt-2">Ingresa a tu cuenta para continuar</p>
          </div>

          <v-alert
            v-if="authStore.error"
            type="error"
            variant="tonal"
            class="mb-6 bg-red-900/20 text-red-400 border border-red-900/50"
            closable
            @click:close="authStore.error = null"
          >
            {{ authStore.error }}
          </v-alert>

          <v-form v-model="formValid" @submit.prevent="handleLogin">
            <v-text-field
              v-model="email"
              :rules="[rules.required, rules.email]"
              label="Correo Electrónico"
              variant="outlined"
              color="premium"
              bg-color="rgba(15, 23, 42, 0.6)"
              prepend-inner-icon="mdi-email-outline"
              class="mb-4"
              required
            ></v-text-field>

            <v-text-field
              v-model="password"
              :rules="[rules.required]"
              :type="showPassword ? 'text' : 'password'"
              label="Contraseña"
              variant="outlined"
              color="premium"
              bg-color="rgba(15, 23, 42, 0.6)"
              prepend-inner-icon="mdi-lock-outline"
              :append-inner-icon="showPassword ? 'mdi-eye-off' : 'mdi-eye'"
              @click:append-inner="showPassword = !showPassword"
              class="mb-6"
              required
            ></v-text-field>

            <v-btn
              type="submit"
              color="premium"
              size="x-large"
              block
              :loading="authStore.loading"
              class="text-none font-bold mb-4"
              elevation="4"
            >
              Iniciar Sesión
            </v-btn>
          </v-form>

          <div class="text-center mt-4">
            <p class="text-gray-400">
              ¿No tienes una cuenta?
              <RouterLink to="/registro" class="text-premium-500 hover:text-white transition-colors ml-1 font-semibold">
                Regístrate aquí
              </RouterLink>
            </p>
          </div>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>
