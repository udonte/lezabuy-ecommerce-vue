import api from "@/helpers/axios";
import { defineStore } from "pinia";
import { ref, computed } from "vue";

export const useProductStore = defineStore("product", () => {
  const products = ref([]);
  const loading = ref(false);

  const fetchProducts = async (tab) => {
    loading.value = true;
    try {
      const response = await api.get(`/products?tab=${tab}`);
      products.value = response.data.data;
    } catch (error) {
      console.error("Failed to fetch products:", error);
    } finally {
      loading.value = false;
    }
  };

  const toggleCompare = (product) => {
    console.log("Compare:", product);
  };

  const openQuickView = (product) => {
    console.log("Quick view:", product);
  };

  const getProducts = computed(() => products.value);

  return {
    products,
    loading,
    fetchProducts,
    toggleCompare,
    openQuickView,
    getProducts,
  };
});
