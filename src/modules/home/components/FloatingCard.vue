<template>
  <div
    class="floating-card"
    :class="[`rarity-${card.rarity}`, { hovered: isHovered }]"
    @mouseenter="isHovered = true"
    @mouseleave="isHovered = false"
    :style="floatingStyle"
  >
    <div class="card-inner">
      <div class="card-front">
        <div class="card-image">
          <img :src="card.image" :alt="card.name" loading="lazy" />
          <div class="card-glow"></div>
        </div>
        <div class="card-info">
          <h4>{{ card.name }}</h4>
          <span class="rarity-badge">{{ card.rarity }}</span>
        </div>
      </div>
      <div class="card-back">
        <div class="card-back-content">
          <div class="back-logo">✨</div>
          <div class="back-text">CardMarket</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from "vue";

const props = defineProps<{
  card: {
    id: number;
    name: string;
    image: string;
    rarity: string;
  };
  index: number;
}>();

const isHovered = ref(false);

const floatingStyle = computed(() => {
  const baseX = (props.index * 30) % 100;
  const baseY = (props.index * 50) % 100;

  return {
    transform: `translate(${baseX}px, ${baseY}px)`,
    animation: `floatCard ${3 + props.index}s ease-in-out infinite`,
  };
});
</script>

<style scoped>
.floating-card {
  position: absolute;
  width: 200px;
  height: 280px;
  cursor: pointer;
  perspective: 1000px;
  transition: transform 0.3s ease;
}

.floating-card:hover {
  transform: translateY(-10px) scale(1.05);
  z-index: 10;
}

.card-inner {
  position: relative;
  width: 100%;
  height: 100%;
  text-align: center;
  transition: transform 0.6s;
  transform-style: preserve-3d;
}

.floating-card:hover .card-inner {
  transform: rotateY(180deg);
}

.card-front,
.card-back {
  position: absolute;
  width: 100%;
  height: 100%;
  backface-visibility: hidden;
  border-radius: 1rem;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
}

.card-front {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.card-image {
  position: relative;
  width: 100%;
  height: 70%;
  overflow: hidden;
}

.card-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.card-glow {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(
    45deg,
    transparent 30%,
    rgba(255, 255, 255, 0.3) 50%,
    transparent 70%
  );
  animation: shine 3s infinite;
}

@keyframes shine {
  0% {
    transform: translateX(-100%);
  }
  20%,
  100% {
    transform: translateX(100%);
  }
}

.card-info {
  padding: 1rem;
  color: white;
}

.card-info h4 {
  margin: 0 0 0.5rem;
  font-size: 1rem;
}

.rarity-badge {
  display: inline-block;
  padding: 0.2rem 0.5rem;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 1rem;
  font-size: 0.7rem;
}

.card-back {
  background: linear-gradient(135deg, #764ba2 0%, #667eea 100%);
  transform: rotateY(180deg);
  display: flex;
  align-items: center;
  justify-content: center;
}

.card-back-content {
  text-align: center;
  color: white;
}

.back-logo {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.back-text {
  font-weight: bold;
  letter-spacing: 2px;
}

@keyframes floatCard {
  0%,
  100% {
    transform: translateY(0px) rotate(0deg);
  }
  50% {
    transform: translateY(-20px) rotate(5deg);
  }
}

.rarity-legendary {
  box-shadow: 0 0 15px rgba(255, 215, 0, 0.5);
}

.rarity-rare {
  box-shadow: 0 0 10px rgba(192, 192, 192, 0.5);
}
</style>
