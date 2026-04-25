<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../../stores/auth';

const router = useRouter();
const authStore = useAuthStore();

const form = ref({
  nombre: '',
  apellido: '',
  nickname: '',
  telefono: '',
  email: '',
  password: '',
  mensaje_bienvenida: '¡Hola! Estoy interesado en tus cartas de PokeMarket.',
});

const showPassword = ref(false);
const formValid = ref(false);

const rules = {
  required: (v: string) => !!v || 'Este campo es requerido',
  email: (v: string) => /.+@.+\..+/.test(v) || 'Ingresa un correo válido',
  minLength: (v: string) => v.length >= 6 || 'Debe tener al menos 6 caracteres',
  phone: (v: string) => /^\+?[0-9\s-]+$/.test(v) || 'Ingresa un teléfono válido'
};

const handleRegister = async () => {
  if (!formValid.value) return;
  
  try {
    await authStore.registerUser(form.value.email, form.value.password, {
      nombre: form.value.nombre,
      apellido: form.value.apellido,
      nickname: form.value.nickname,
      telefono: form.value.telefono,
      mensaje_bienvenida: form.value.mensaje_bienvenida,
      tipo_usuario: 'user'
    });
    router.push('/');
  } catch (error) {
    console.error(error);
  }
};
</script>

<template>
  <v-container class="py-12 bg-gray-900 min-h-screen" fluid>
    <v-row align="center" justify="center">
      <v-col cols="12" sm="10" md="8" lg="6">
        <v-card class="bg-gray-800 text-white border border-gray-700 pa-6 shadow-2xl rounded-xl" elevation="0">
          <div class="text-center mb-8">
            <v-icon icon="mdi-account-plus-outline" color="premium" size="x-large" class="mb-4"></v-icon>
            <h1 class="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-premium-500 to-purple-500">
              Únete a la Comunidad
            </h1>
            <p class="text-gray-400 mt-2">Crea tu cuenta para empezar a intercambiar cartas</p>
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

          <v-form v-model="formValid" @submit.prevent="handleRegister">
            <v-row>
              <v-col cols="12" sm="6">
                <v-text-field
                  v-model="form.nombre"
                  :rules="[rules.required]"
                  label="Nombre"
                  variant="outlined"
                  color="premium"
                  bg-color="rgba(15, 23, 42, 0.6)"
                  required
                ></v-text-field>
              </v-col>
              <v-col cols="12" sm="6">
                <v-text-field
                  v-model="form.apellido"
                  :rules="[rules.required]"
                  label="Apellido"
                  variant="outlined"
                  color="premium"
                  bg-color="rgba(15, 23, 42, 0.6)"
                  required
                ></v-text-field>
              </v-col>
            </v-row>

            <v-row>
              <v-col cols="12" sm="6">
                <v-text-field
                  v-model="form.nickname"
                  :rules="[rules.required]"
                  label="Nickname (Único)"
                  variant="outlined"
                  color="premium"
                  bg-color="rgba(15, 23, 42, 0.6)"
                  prepend-inner-icon="mdi-account-badge"
                  hint="Será visible para otros usuarios"
                  required
                ></v-text-field>
              </v-col>
              <v-col cols="12" sm="6">
                <v-text-field
                  v-model="form.telefono"
                  :rules="[rules.required, rules.phone]"
                  label="Teléfono (WhatsApp)"
                  variant="outlined"
                  color="premium"
                  bg-color="rgba(15, 23, 42, 0.6)"
                  prepend-inner-icon="mdi-whatsapp"
                  hint="Incluye código de país (ej. +569...)"
                  required
                ></v-text-field>
              </v-col>
            </v-row>

            <v-text-field
              v-model="form.email"
              :rules="[rules.required, rules.email]"
              label="Correo Electrónico"
              variant="outlined"
              color="premium"
              bg-color="rgba(15, 23, 42, 0.6)"
              prepend-inner-icon="mdi-email-outline"
              class="mt-4"
              required
            ></v-text-field>

            <v-text-field
              v-model="form.password"
              :rules="[rules.required, rules.minLength]"
              :type="showPassword ? 'text' : 'password'"
              label="Contraseña"
              variant="outlined"
              color="premium"
              bg-color="rgba(15, 23, 42, 0.6)"
              prepend-inner-icon="mdi-lock-outline"
              :append-inner-icon="showPassword ? 'mdi-eye-off' : 'mdi-eye'"
              @click:append-inner="showPassword = !showPassword"
              class="mt-2"
              required
            ></v-text-field>

            <v-textarea
              v-model="form.mensaje_bienvenida"
              :rules="[rules.required]"
              label="Mensaje de Bienvenida por defecto (WhatsApp)"
              variant="outlined"
              color="premium"
              bg-color="rgba(15, 23, 42, 0.6)"
              rows="2"
              hint="El texto que verán los usuarios cuando te contacten para una carta."
              class="mt-2 mb-6"
              required
            ></v-textarea>

            <v-btn
              type="submit"
              color="premium"
              size="x-large"
              block
              :loading="authStore.loading"
              class="text-none font-bold mb-4"
              elevation="4"
            >
              Completar Registro
            </v-btn>
          </v-form>

          <div class="text-center mt-4">
            <p class="text-gray-400">
              ¿Ya tienes una cuenta?
              <RouterLink to="/login" class="text-premium-500 hover:text-white transition-colors ml-1 font-semibold">
                Inicia sesión aquí
              </RouterLink>
            </p>
          </div>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>
