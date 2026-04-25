<template>
  <footer class="premium-footer">
    <!-- Onda decorativa superior -->
    <div class="footer-wave">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 120">
        <path fill="currentColor" fill-opacity="0.1" d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,0L1360,0C1280,0,1120,0,960,0C800,0,640,0,480,0C320,0,160,0,80,0L0,0Z"></path>
      </svg>
    </div>

    <div class="footer-container">
      <!-- Grid principal - Ahora con 3 columnas -->
      <div class="footer-grid">
        <!-- Columna 1: Marca y Redes Sociales -->
        <div class="footer-column brand-column">
          <div class="brand-container">
            <div class="brand-icon animate-float">
              <v-icon icon="mdi-cards-playing-outline" size="40" color="#667eea"></v-icon>
            </div>
            <h3 class="brand-name">
              Poke<span class="gradient-text">Market</span>
            </h3>
            <p class="brand-tagline">Tu colección, tu mercado</p>
          </div>
          
          <div class="social-links">
            <a href="#" class="social-link" aria-label="Facebook">
              <v-icon icon="mdi-facebook" size="20"></v-icon>
            </a>
            <a href="#" class="social-link" aria-label="Instagram">
              <v-icon icon="mdi-instagram" size="20"></v-icon>
            </a>
            <a href="#" class="social-link" aria-label="Twitter">
              <v-icon icon="mdi-twitter" size="20"></v-icon>
            </a>
            <a href="#" class="social-link" aria-label="Discord">
              <v-icon icon="mdi-discord" size="20"></v-icon>
            </a>
          </div>
        </div>

        <!-- Columna 2: Enlaces rápidos / Navegación -->
        <div class="footer-column">
          <h4 class="footer-title">
            <span class="title-decoration"></span>
            Navegación
          </h4>
          <ul class="footer-links">
            <li><router-link to="/" class="footer-link">Inicio</router-link></li>
            <li><router-link to="/" class="footer-link">Vitrina</router-link></li>
            <li><router-link to="/noticias" class="footer-link">Noticias</router-link></li>
            <li><router-link to="/about" class="footer-link">Acerca de</router-link></li>
            <li><a href="#" class="footer-link">Contacto</a></li>
          </ul>
        </div>

        <!-- Columna 3: Soporte y Legal (antes era columna 4) -->
        <div class="footer-column">
          <h4 class="footer-title">
            <span class="title-decoration"></span>
            Soporte
          </h4>
          <ul class="footer-links">
            <li><a href="#" class="footer-link">Centro de ayuda</a></li>
            <li><a href="#" class="footer-link">Términos y condiciones</a></li>
            <li><a href="#" class="footer-link">Política de privacidad</a></li>
            <li><a href="#" class="footer-link">Preguntas frecuentes</a></li>
          </ul>
        </div>
      </div>

      <!-- Separador elegante -->
      <div class="footer-divider">
        <div class="divider-line"></div>
        <div class="divider-icon">
          <v-icon icon="mdi-cards-heart" size="16"></v-icon>
        </div>
        <div class="divider-line"></div>
      </div>

      <!-- Bottom bar -->
      <div class="footer-bottom">
        <div class="copyright">
          <v-icon icon="mdi-copyright" size="14" class="mr-1"></v-icon>
          {{ new Date().getFullYear() }} PokeMarket TCG. Todos los derechos reservados.
        </div>
        
        <div class="credits">
          <span class="credits-text">Desarrollado por</span>
          <a 
            href="https://www.ingeniumbright.com" 
            target="_blank" 
            rel="noopener noreferrer" 
            class="credits-link"
          >
            <span class="credits-glow">IngeniumBright</span>
            <span class="credits-sparkle">✨</span>
          </a>
        </div>

        <div class="legal-note">
          <v-icon icon="mdi-information-outline" size="12" class="mr-1"></v-icon>
          Las imágenes de cartas son propiedad de sus respectivos dueños
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
// Componente puro, sin lógica adicional
</script>

<style scoped>
.premium-footer {
  position: relative;
  background: linear-gradient(135deg, #0a0e1a 0%, #0f172a 50%, #1a1a2e 100%);
  color: #e2e8f0;
  margin-top: 4rem;
  overflow: hidden;
}

/* Efecto de brillo sutil en el fondo */
.premium-footer::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: radial-gradient(circle at 20% 50%, rgba(102, 126, 234, 0.08) 0%, transparent 50%);
  pointer-events: none;
}

/* Onda superior */
.footer-wave {
  position: absolute;
  top: -2px;
  left: 0;
  right: 0;
  color: #0f172a;
  line-height: 0;
  transform: rotate(180deg);
}

.footer-wave svg {
  width: 100%;
  height: 60px;
}

/* Contenedor principal */
.footer-container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 3rem 2rem 1.5rem;
  position: relative;
  z-index: 1;
}

/* Grid responsivo - Ahora optimizado para 3 columnas */
.footer-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 3rem;
  margin-bottom: 2rem;
}

/* Columnas */
.footer-column {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

/* Marca */
.brand-column {
  gap: 1.5rem;
}

.brand-container {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.brand-icon {
  filter: drop-shadow(0 0 20px rgba(102, 126, 234, 0.3));
  transition: transform 0.3s ease;
}

.brand-icon:hover {
  transform: scale(1.05);
}

.animate-float {
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-5px); }
}

.brand-name {
  font-size: 1.5rem;
  font-weight: 800;
  margin: 0;
  letter-spacing: -0.5px;
}

.gradient-text {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.brand-tagline {
  font-size: 0.8rem;
  color: #94a3b8;
  margin: 0;
  letter-spacing: 0.5px;
}

/* Títulos de sección */
.footer-title {
  font-size: 1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin: 0;
  position: relative;
  display: inline-block;
}

.title-decoration {
  position: absolute;
  bottom: -4px;
  left: 0;
  width: 30px;
  height: 2px;
  background: linear-gradient(90deg, #667eea, #764ba2);
  border-radius: 2px;
}

/* Enlaces */
.footer-links {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.footer-link {
  color: #94a3b8;
  text-decoration: none;
  font-size: 0.875rem;
  transition: all 0.3s ease;
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
}

.footer-link::before {
  content: '→';
  opacity: 0;
  transform: translateX(-8px);
  transition: all 0.3s ease;
}

.footer-link:hover {
  color: #667eea;
  transform: translateX(4px);
}

.footer-link:hover::before {
  opacity: 1;
  transform: translateX(0);
}

/* Redes sociales */
.social-links {
  display: flex;
  gap: 1rem;
}

.social-link {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 50%;
  transition: all 0.3s ease;
  color: #94a3b8;
  text-decoration: none;
}

.social-link:hover {
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: white;
  transform: translateY(-3px);
  box-shadow: 0 5px 15px rgba(102, 126, 234, 0.3);
}

/* Separador */
.footer-divider {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin: 1.5rem 0;
}

.divider-line {
  flex: 1;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(102, 126, 234, 0.3), transparent);
}

.divider-icon {
  color: #667eea;
  opacity: 0.6;
}

/* Bottom bar */
.footer-bottom {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  padding-top: 1rem;
  font-size: 0.7rem;
  color: #64748b;
}

.copyright, .legal-note {
  display: flex;
  align-items: center;
}

.credits {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.credits-text {
  opacity: 0.7;
}

.credits-link {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  background: linear-gradient(135deg, #667eea, #764ba2);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s ease;
  position: relative;
}

.credits-link:hover {
  gap: 0.5rem;
}

.credits-glow {
  position: relative;
}

.credits-sparkle {
  font-size: 0.8rem;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.credits-link:hover .credits-sparkle {
  opacity: 1;
}

/* Responsive */
@media (max-width: 968px) {
  .footer-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 2rem;
  }
}

@media (max-width: 768px) {
  .footer-container {
    padding: 2rem 1rem 1rem;
  }
  
  .footer-bottom {
    flex-direction: column;
    text-align: center;
  }
  
  .brand-container {
    justify-content: center;
  }
  
  .social-links {
    justify-content: center;
  }
}

@media (max-width: 480px) {
  .footer-grid {
    grid-template-columns: 1fr;
    text-align: center;
    gap: 1.5rem;
  }
  
  .footer-title {
    display: inline-block;
    margin: 0 auto;
  }
  
  .title-decoration {
    left: 50%;
    transform: translateX(-50%);
  }
  
  .footer-link::before {
    display: none;
  }
  
  .footer-link:hover {
    transform: none;
  }
}
</style>
