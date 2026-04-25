<template>
  <header class="header glass-effect">
    <div class="header-container">
      <!-- Logo con animación -->
      <router-link to="/" class="logo">
        <div class="logo-icon">
          <span class="animate-pulse">✨</span>
        </div>
        <span class="logo-text">CardMarket</span>
        <span class="logo-badge">PREMIUM</span>
      </router-link>

      <!-- Navegación Desktop -->
      <nav class="nav-desktop">
        <router-link to="/" class="nav-link">Inicio</router-link>
        <router-link to="/vitrina" class="nav-link">Vitrina</router-link>
        <router-link to="/noticias" class="nav-link">Noticias</router-link>
        <router-link v-if="isAuthenticated" to="/mis-cartas" class="nav-link">
          Mis Cartas
        </router-link>
      </nav>

      <!-- Acciones -->
      <div class="header-actions">
        <button v-if="!isAuthenticated" @click="openAuthModal" class="btn-login">
          <span>Iniciar Sesión</span>
        </button>
        <button v-else @click="showUserMenu" class="user-avatar">
          <img :src="userAvatar" :alt="userName" />
          <span class="status-dot online"></span>
        </button>

        <!-- Botón publicar (destacado) -->
        <button v-if="isAuthenticated" @click="goToPublish" class="btn-publish">
          <span class="btn-publish-icon">+</span>
          <span>Publicar Carta</span>
        </button>

        <!-- Mobile menu -->
        <button @click="toggleMobileMenu" class="mobile-menu-btn">
          <span class="menu-icon"></span>
        </button>
      </div>
    </div>

    <!-- Menú móvil desplegable -->
    <transition name="slide-down">
      <div v-if="mobileMenuOpen" class="mobile-menu glass-effect">
        <router-link to="/" @click="mobileMenuOpen = false">Inicio</router-link>
        <router-link to="/vitrina" @click="mobileMenuOpen = false">Vitrina</router-link>
        <router-link to="/noticias" @click="mobileMenuOpen = false">Noticias</router-link>
        <router-link v-if="isAuthenticated" to="/mis-cartas" @click="mobileMenuOpen = false">
          Mis Cartas
        </router-link>
      </div>
    </transition>

    <!-- Modal de autenticación -->
    <AuthModal v-model="showAuth" />
  </header>
</template>

<script setup lang="ts">
import { ref, computed } from "vue";
import { useRouter } from "vue-router";
import { useAuth } from "@/composables/useAuth";
import AuthModal from "@/modules/auth/components/AuthModal.vue";

const router = useRouter();
const { user, isAuthenticated, signOut } = useAuth();
const mobileMenuOpen = ref(false);
const showAuth = ref(false);

const userName = computed(() => user.value?.displayName || "Usuario");
const userAvatar = computed(() => user.value?.photoURL || "/default-avatar.png");

const openAuthModal = () => {
  showAuth.value = true;
};

const showUserMenu = () => {
  // Menú de usuario con opciones
  const menu = document.createElement("div");
  // Implementar menú flotante
};

const goToPublish = () => {
  router.push("/publicar-carta");
};

const toggleMobileMenu = () => {
  mobileMenuOpen.value = !mobileMenuOpen.value;
};
</script>

<style scoped>
.header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.glass-effect {
  background: rgba(255, 255, 255, 0.95);
  box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
}

.header-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 1rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  text-decoration: none;
  transition: transform 0.3s ease;
}

.logo:hover {
  transform: scale(1.05);
}

.logo-icon {
  font-size: 2rem;
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  0%,
  100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-5px);
  }
}

.logo-text {
  font-size: 1.5rem;
  font-weight: 700;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.logo-badge {
  font-size: 0.7rem;
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  padding: 0.2rem 0.5rem;
  border-radius: 1rem;
  color: white;
  font-weight: bold;
}

.nav-desktop {
  display: flex;
  gap: 2rem;
}

.nav-link {
  text-decoration: none;
  color: #4a5568;
  font-weight: 500;
  transition: all 0.3s ease;
  position: relative;
}

.nav-link::after {
  content: "";
  position: absolute;
  bottom: -5px;
  left: 0;
  width: 0;
  height: 2px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  transition: width 0.3s ease;
}

.nav-link:hover::after,
.nav-link.router-link-active::after {
  width: 100%;
}

.btn-publish {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 0.6rem 1.2rem;
  border-radius: 2rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.btn-publish:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
}

.btn-publish-icon {
  font-size: 1.2rem;
  font-weight: bold;
}

.user-avatar {
  position: relative;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  cursor: pointer;
  border: 2px solid #667eea;
  transition: all 0.3s ease;
}

.user-avatar:hover {
  transform: scale(1.1);
}

.user-avatar img {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
}

.status-dot {
  position: absolute;
  bottom: 0;
  right: 0;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  border: 2px solid white;
}

.status-dot.online {
  background: #48bb78;
}

.mobile-menu {
  position: fixed;
  top: 70px;
  left: 0;
  right: 0;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  z-index: 999;
}

.mobile-menu a {
  text-decoration: none;
  color: #4a5568;
  padding: 0.5rem;
  text-align: center;
}

@media (max-width: 768px) {
  .nav-desktop,
  .btn-publish {
    display: none;
  }
}

@media (min-width: 769px) {
  .mobile-menu-btn,
  .mobile-menu {
    display: none;
  }
}
</style>
