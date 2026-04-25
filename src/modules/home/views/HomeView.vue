<template>
  <div class="home-premium">
    <!-- Hero Section con efecto parallax -->
    <section class="hero-section">
      <div class="hero-background">
        <div class="gradient-orb orb-1"></div>
        <div class="gradient-orb orb-2"></div>
        <div class="gradient-orb orb-3"></div>
      </div>

      <div class="hero-content">
        <div class="hero-text">
          <div class="badge-container">
            <span class="hero-badge animate-slide-in">🔥 Plataforma Premium</span>
          </div>

          <h1 class="hero-title animate-slide-in-delay">
            Intercambia y Vende
            <span class="gradient-text">Cartas de Colección</span>
            con Seguridad
          </h1>

          <p class="hero-description animate-slide-in-delay-2">
            Únete a la comunidad más grande de coleccionistas. Publica tus cartas repetidas,
            encuentra tesoros escondidos y conecta con otros apasionados.
          </p>

          <div class="hero-actions animate-slide-in-delay-3">
            <button @click="scrollToCategories" class="btn-primary">
              <span>Explorar Colecciones</span>
              <span class="btn-icon">→</span>
            </button>
            <button @click="openAuthModal" class="btn-secondary">
              <span>Comienza Gratis</span>
            </button>
          </div>

          <!-- Stats -->
          <div class="hero-stats animate-slide-in-delay-4">
            <div class="stat">
              <div class="stat-number">10K+</div>
              <div class="stat-label">Cartas Publicadas</div>
            </div>
            <div class="stat">
              <div class="stat-number">2.5K+</div>
              <div class="stat-label">Coleccionistas</div>
            </div>
            <div class="stat">
              <div class="stat-number">98%</div>
              <div class="stat-label">Satisfacción</div>
            </div>
          </div>
        </div>

        <!-- Cards Flotantes 3D -->
        <div class="hero-cards">
          <FloatingCard
            v-for="(card, index) in floatingCards"
            :key="card.id"
            :card="card"
            :index="index"
            :style="{ animationDelay: `${index * 0.2}s` }"
          />
        </div>
      </div>

      <!-- Scroll Indicator -->
      <div class="scroll-indicator" @click="scrollToCategories">
        <div class="mouse"></div>
        <div class="arrow"></div>
      </div>
    </section>

    <!-- Categorías Populares -->
    <section id="categories" class="categories-section">
      <div class="section-header">
        <span class="section-badge">Colecciones</span>
        <h2 class="section-title">Las más <span class="gradient-text">Buscadas</span></h2>
        <p class="section-description">Explora por categorías y encuentra tu próxima carta</p>
      </div>

      <div class="categories-grid">
        <CategoryCard v-for="category in categories" :key="category.name" :category="category" />
      </div>
    </section>

    <!-- Cartas Destacadas -->
    <section class="featured-section">
      <div class="section-header">
        <span class="section-badge">Destacados</span>
        <h2 class="section-title">Cartas <span class="gradient-text">Imperdibles</span></h2>
        <p class="section-description">Las cartas más codiciadas por nuestra comunidad</p>
      </div>

      <div class="featured-grid">
        <FeaturedCard v-for="card in featuredCards" :key="card.id" :card="card" />
      </div>

      <button class="btn-view-all" @click="goToVitrina">Ver todas las cartas →</button>
    </section>

    <!-- CTA Final -->
    <section class="cta-section">
      <div class="cta-content">
        <h3>¿Listo para empezar?</h3>
        <p>Únete hoy mismo y comienza a coleccionar como nunca antes</p>
        <button @click="openAuthModal" class="btn-cta">
          Crear Cuenta Gratis
          <span class="sparkle">✨</span>
        </button>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import FloatingCard from "../components/FloatingCard.vue";
import CategoryCard from "../components/CategoryCard.vue";
import FeaturedCard from "../components/FeaturedCard.vue";

const router = useRouter();

// Datos de ejemplo para cartas flotantes
const floatingCards = ref([
  { id: 1, name: "Charizard", image: "/cards/charizard.png", rarity: "legendary" },
  { id: 2, name: "Pikachu", image: "/cards/pikachu.png", rarity: "rare" },
  { id: 3, name: "Mewtwo", image: "/cards/mewtwo.png", rarity: "legendary" },
  { id: 4, name: "Eevee", image: "/cards/eevee.png", rarity: "common" },
]);

const categories = ref([
  { name: "Pokémon", icon: "⚡", count: 5432, color: "from-yellow-400 to-red-500" },
  { name: "Magic", icon: "🃏", count: 3210, color: "from-blue-400 to-purple-500" },
  { name: "Yu-Gi-Oh!", icon: "🐉", count: 2876, color: "from-orange-400 to-red-500" },
  { name: "Otras", icon: "🎴", count: 1543, color: "from-green-400 to-teal-500" },
]);

const featuredCards = ref([
  {
    id: 1,
    name: "Charizard 1st Edition",
    price: 5000,
    image: "/cards/charizard-1st.jpg",
    seller: "CardMaster",
  },
  {
    id: 2,
    name: "Black Lotus",
    price: 15000,
    image: "/cards/black-lotus.jpg",
    seller: "MagicCollector",
  },
  {
    id: 3,
    name: "Blue-Eyes White Dragon",
    price: 2500,
    image: "/cards/blue-eyes.jpg",
    seller: "YugiFan",
  },
  {
    id: 4,
    name: "Pikachu Illustrator",
    price: 25000,
    image: "/cards/pikachu-illustrator.jpg",
    seller: "RareHunter",
  },
]);

const scrollToCategories = () => {
  const categoriesSection = document.getElementById("categories");
  if (categoriesSection) {
    categoriesSection.scrollIntoView({ behavior: "smooth" });
  }
};

const goToVitrina = () => {
  router.push("/vitrina");
};

const openAuthModal = () => {
  // Abrir modal de autenticación
  console.log("Abrir modal de login");
};

onMounted(() => {
  // Animaciones al scroll
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate-in");
        }
      });
    },
    { threshold: 0.1 },
  );

  document.querySelectorAll(".categories-grid, .featured-grid").forEach((el) => {
    observer.observe(el);
  });
});
</script>

<style scoped>
.home-premium {
  overflow-x: hidden;
}

/* Hero Section */
.hero-section {
  min-height: 100vh;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.hero-background {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  overflow: hidden;
}

.gradient-orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.5;
  animation: floatOrb 20s ease-in-out infinite;
}

.orb-1 {
  width: 500px;
  height: 500px;
  background: #ff6b6b;
  top: -250px;
  left: -250px;
}

.orb-2 {
  width: 600px;
  height: 600px;
  background: #4ecdc4;
  bottom: -300px;
  right: -300px;
  animation-delay: -5s;
}

.orb-3 {
  width: 400px;
  height: 400px;
  background: #ffe66d;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  animation-delay: -10s;
}

@keyframes floatOrb {
  0%,
  100% {
    transform: translate(0, 0) rotate(0deg);
  }
  33% {
    transform: translate(30px, -30px) rotate(120deg);
  }
  66% {
    transform: translate(-20px, 20px) rotate(240deg);
  }
}

.hero-content {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 2rem;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
  position: relative;
  z-index: 2;
}

.hero-text {
  color: white;
}

.badge-container {
  margin-bottom: 1.5rem;
}

.hero-badge {
  display: inline-block;
  padding: 0.5rem 1rem;
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
  border-radius: 2rem;
  font-size: 0.9rem;
  font-weight: 500;
}

.hero-title {
  font-size: 3.5rem;
  font-weight: 800;
  line-height: 1.2;
  margin-bottom: 1.5rem;
}

.gradient-text {
  background: linear-gradient(135deg, #ffd89b 0%, #c7e9fb 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.hero-description {
  font-size: 1.2rem;
  line-height: 1.6;
  margin-bottom: 2rem;
  opacity: 0.9;
}

.hero-actions {
  display: flex;
  gap: 1rem;
  margin-bottom: 3rem;
}

.btn-primary {
  padding: 1rem 2rem;
  background: white;
  color: #667eea;
  border: none;
  border-radius: 2rem;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.3s ease;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
}

.btn-icon {
  transition: transform 0.3s ease;
}

.btn-primary:hover .btn-icon {
  transform: translateX(5px);
}

.btn-secondary {
  padding: 1rem 2rem;
  background: transparent;
  color: white;
  border: 2px solid white;
  border-radius: 2rem;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-secondary:hover {
  background: rgba(255, 255, 255, 0.1);
  transform: translateY(-2px);
}

.hero-stats {
  display: flex;
  gap: 3rem;
}

.stat-number {
  font-size: 2rem;
  font-weight: 800;
  margin-bottom: 0.5rem;
}

.stat-label {
  opacity: 0.8;
  font-size: 0.9rem;
}

/* Scroll Indicator */
.scroll-indicator {
  position: absolute;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%);
  cursor: pointer;
  z-index: 2;
}

.mouse {
  width: 30px;
  height: 50px;
  border: 2px solid white;
  border-radius: 15px;
  position: relative;
  margin-bottom: 0.5rem;
}

.mouse::before {
  content: "";
  position: absolute;
  top: 10px;
  left: 50%;
  transform: translateX(-50%);
  width: 4px;
  height: 8px;
  background: white;
  border-radius: 2px;
  animation: scroll 2s infinite;
}

@keyframes scroll {
  0% {
    transform: translateX(-50%) translateY(0);
    opacity: 1;
  }
  100% {
    transform: translateX(-50%) translateY(20px);
    opacity: 0;
  }
}

/* Categories Section */
.categories-section,
.featured-section {
  padding: 5rem 2rem;
  background: white;
}

.section-header {
  text-align: center;
  max-width: 800px;
  margin: 0 auto 3rem;
}

.section-badge {
  display: inline-block;
  padding: 0.5rem 1rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 2rem;
  font-size: 0.9rem;
  font-weight: 600;
  margin-bottom: 1rem;
}

.section-title {
  font-size: 2.5rem;
  font-weight: 800;
  margin-bottom: 1rem;
}

.section-description {
  color: #718096;
  font-size: 1.1rem;
}

.categories-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;
}

.featured-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  max-width: 1400px;
  margin: 0 auto 3rem;
}

.btn-view-all {
  display: block;
  margin: 0 auto;
  padding: 1rem 2rem;
  background: transparent;
  color: #667eea;
  border: 2px solid #667eea;
  border-radius: 2rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-view-all:hover {
  background: #667eea;
  color: white;
  transform: translateY(-2px);
}

/* CTA Section */
.cta-section {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 5rem 2rem;
  position: relative;
  overflow: hidden;
}

.cta-content {
  text-align: center;
  max-width: 600px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
}

.cta-content h3 {
  font-size: 2.5rem;
  font-weight: 800;
  color: white;
  margin-bottom: 1rem;
}

.cta-content p {
  font-size: 1.2rem;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 2rem;
}

.btn-cta {
  padding: 1rem 2rem;
  background: white;
  color: #667eea;
  border: none;
  border-radius: 2rem;
  font-weight: 600;
  font-size: 1.1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
}

.btn-cta:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
}

.sparkle {
  animation: sparkle 1s infinite;
}

@keyframes sparkle {
  0%,
  100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.5;
    transform: scale(1.2);
  }
}

/* Responsive */
@media (max-width: 968px) {
  .hero-content {
    grid-template-columns: 1fr;
    text-align: center;
  }

  .hero-title {
    font-size: 2.5rem;
  }

  .hero-actions {
    justify-content: center;
  }

  .hero-stats {
    justify-content: center;
  }
}

/* Animaciones */
.animate-slide-in {
  animation: slideIn 0.6s ease-out;
}

.animate-slide-in-delay {
  animation: slideIn 0.6s ease-out 0.2s both;
}

.animate-slide-in-delay-2 {
  animation: slideIn 0.6s ease-out 0.4s both;
}

.animate-slide-in-delay-3 {
  animation: slideIn 0.6s ease-out 0.6s both;
}

.animate-slide-in-delay-4 {
  animation: slideIn 0.6s ease-out 0.8s both;
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
