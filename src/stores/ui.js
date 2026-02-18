// stores/ui.js
import { defineStore } from "pinia";
import { ref, computed } from "vue";

export const useUIStore = defineStore("ui", () => {
  // UI states
  const cartOpen = ref(false);
  const quickViewOpen = ref(false);
  const compareSidebarOpen = ref(false);
  const quickViewProduct = ref(null);
  const searchModalOpen = ref(false);
  const isAcceptedTerms = ref(false);

  // accepted terms computed
  const canBuy = computed(() => isAcceptedTerms.value);

  // Wishlist

  const compareItems = ref([]);

  // Computed
  const compareCount = computed(() => compareItems.value.length);

  const isInCompare = computed(() => (productId) => {
    return compareItems.value.some((item) => item.id === productId);
  });

  // Cart actions
  const openCart = () => (cartOpen.value = true);
  const closeCart = () => (cartOpen.value = false);

  // Search modal actions
  const openSearchModal = () => (searchModalOpen.value = true);
  const closeSearchModal = () => (searchModalOpen.value = false);

  // Quick view actions
  const openQuickView = (product) => {
    quickViewProduct.value = product;
    quickViewOpen.value = true;
  };

  const closeQuickView = () => {
    quickViewOpen.value = false;
    quickViewProduct.value = null;
  };

  // Compare actions
  const toggleCompare = (product) => {
    const index = compareItems.value.findIndex(
      (item) => item.id === product.id,
    );
    if (index === -1) {
      if (compareItems.value.length < 4) {
        // Max 4 items to compare
        compareItems.value.push(product);
      } else {
        alert("You can compare up to 4 products");
        return;
      }
    } else {
      compareItems.value.splice(index, 1);
    }
  };

  const removeFromCompare = (productId) => {
    compareItems.value = compareItems.value.filter(
      (item) => item.id !== productId,
    );
  };

  const clearCompare = () => {
    compareItems.value = [];
  };

  const openCompareSidebar = () => (compareSidebarOpen.value = true);
  const closeCompareSidebar = () => (compareSidebarOpen.value = false);

  return {
    // State
    cartOpen,
    quickViewOpen,
    compareSidebarOpen,
    quickViewProduct,
    compareItems,

    // Computed
    compareCount,
    isInCompare,

    // Cart
    openCart,
    closeCart,

    // Quick view
    openQuickView,
    closeQuickView,

    // Compare
    toggleCompare,
    removeFromCompare,
    clearCompare,
    openCompareSidebar,
    closeCompareSidebar,
    // Search modal
    searchModalOpen,
    openSearchModal,
    closeSearchModal,
    // Terms
    canBuy,
  };
});
