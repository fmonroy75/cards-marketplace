<template>
  <div class="category-card" :style="cardStyle">
    <div class="category-icon">{{ category.icon }}</div>
    <h3 class="category-name">{{ category.name }}</h3>
    <p class="category-count">{{ category.count }} cartas</p>
    <div class="category-overlay"></div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";

const props = defineProps<{
  category: {
    name: string;
    icon: string;
    count: number;
    color: string;
  };
}>();

const cardStyle = computed(() => ({
  background: `linear-gradient(135deg, ${props.category.color.split(" ")[1]}, ${props.category.color.split(" ")[3]})`,
}));
</script>

<style scoped>
.category-card {
  position: relative;
  padding: 2rem;
  border-radius: 1rem;
  text-align: center;
  color: white;
  cursor: pointer;
  transition: all 0.3s ease;
  overflow: hidden;
}

.category-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
}

.category-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
  position: relative;
  z-index: 1;
}

.category-name {
  font-size: 1.5rem;
  margin-bottom: 0.5rem;
  position: relative;
  z-index: 1;
}

.category-count {
  opacity: 0.9;
  position: relative;
  z-index: 1;
}

.category-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.2);
  transition: all 0.3s ease;
}

.category-card:hover .category-overlay {
  background: rgba(0, 0, 0, 0.4);
}
</style>
