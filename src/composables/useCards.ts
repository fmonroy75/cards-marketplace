import { ref, computed } from "vue";
import { db } from "@/plugins/firebase";
import {
  collection,
  query,
  where,
  orderBy,
  limit,
  startAfter,
  getDocs,
  addDoc,
  updateDoc,
  doc,
  deleteDoc,
} from "firebase/firestore";
import type { Card, CardFilters } from "@/types/card.types";
import { useAuth } from "./useAuth";

export function useCards() {
  const cards = ref<Card[]>([]);
  const loading = ref(false);
  const lastVisible = ref<any>(null);
  const hasMore = ref(true);
  const { user } = useAuth();

  // Cache con Map para optimización
  const cardCache = new Map<string, Card>();

  const filteredCards = computed(() => {
    return cards.value.sort((a, b) => b.createdAt.seconds - a.createdAt.seconds);
  });

  // Carga paginada premium
  async function loadCards(filters?: CardFilters, loadMore = false) {
    if (loading.value) return;
    loading.value = true;

    try {
      let constraints = [];

      if (filters?.coleccion) {
        constraints.push(where("coleccion", "==", filters.coleccion));
      }
      if (filters?.intencion) {
        constraints.push(where("intencion", "==", filters.intencion));
      }
      if (filters?.condicion) {
        constraints.push(where("condicion", "==", filters.condicion));
      }

      constraints.push(orderBy("createdAt", "desc"));
      constraints.push(limit(12));

      if (loadMore && lastVisible.value) {
        constraints.push(startAfter(lastVisible.value));
      }

      const q = query(collection(db, "cards"), ...constraints);
      const snapshot = await getDocs(q);

      const newCards = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Card[];

      // Cachear resultados
      newCards.forEach((card) => cardCache.set(card.id, card));

      if (loadMore) {
        cards.value.push(...newCards);
      } else {
        cards.value = newCards;
      }

      lastVisible.value = snapshot.docs[snapshot.docs.length - 1];
      hasMore.value = snapshot.docs.length === 12;
    } catch (error) {
      console.error("Error loading cards:", error);
      throw error;
    } finally {
      loading.value = false;
    }
  }

  async function publishCard(cardData: Omit<Card, "id" | "createdAt" | "usuarioId">) {
    if (!user.value) throw new Error("Must be logged in");

    const newCard = {
      ...cardData,
      usuarioId: user.value.uid,
      createdAt: new Date(),
      estado: "disponible",
    };

    const docRef = await addDoc(collection(db, "cards"), newCard);
    return { id: docRef.id, ...newCard };
  }

  async function updateCardStatus(cardId: string, estado: "vendida" | "intercambiada") {
    const cardRef = doc(db, "cards", cardId);
    await updateDoc(cardRef, { estado, updatedAt: new Date() });
  }

  async function deleteCard(cardId: string) {
    const cardRef = doc(db, "cards", cardId);
    await deleteDoc(cardRef);
    cards.value = cards.value.filter((c) => c.id !== cardId);
    cardCache.delete(cardId);
  }

  // Precarga inteligente
  function preloadNearbyCards(currentCardId: string) {
    const currentIndex = cards.value.findIndex((c) => c.id === currentCardId);
    const nearbyCards = cards.value.slice(currentIndex, currentIndex + 5);
    nearbyCards.forEach((card) => {
      const img = new Image();
      img.src = card.imagenUrl;
    });
  }

  return {
    cards: readonly(cards),
    loading: readonly(loading),
    hasMore: readonly(hasMore),
    filteredCards,
    loadCards,
    publishCard,
    updateCardStatus,
    deleteCard,
    preloadNearbyCards,
    getCachedCard: (id: string) => cardCache.get(id),
  };
}
