import { defineStore } from "pinia";
import { useAuthStore } from "./auth";
import { computed, ref } from "vue";
import api from "@/helpers/axios";
import { toast } from "vue3-toastify";

export const useWishlistStore = defineStore("wishlist", () => {
  const auth = useAuthStore();
  const wishlistItems = ref([]);
  const loading = ref(false);

  const wishlistCount = computed(() => wishlistItems.value.length);

  const isInWishlist = computed(
    () => (productId) =>
      wishlistItems.value.some((item) => item.id === productId),
  );

  const fetchWishlistItems = async () => {
    loading.value = true;
    try {
      const response = await api.get("/wishlist");
      wishlistItems.value = response.data.data;
      console.log((wishlistItems.value = response.data.data));
    } catch (error) {
      console.log(error);
    } finally {
      loading.value = false;
    }
  };

  const addToWishlist = async (productId) => {
    loading.value = true;
    try {
      await api.post(`/wishlist/add/`, {
        product_id: productId,
      });
      fetchWishlistItems();
      toast.success("Item added to wishlist");
    } catch (error) {
      console.log(error);
    } finally {
      loading.value = false;
    }
  };

  const deleteWishlistItem = async (productId) => {
    loading.value = true;
    try {
      await api.delete(`/wishlist/${productId}`);
      fetchWishlistItems();
      toast.success("Item removed from wishlist");
    } catch (error) {
      console.log(error);
    } finally {
      loading.value = false;
    }
  };

  const toggleWishlist = (product) => {
    if (!auth.isAuthenticated) {
      toast.info("Please login to use wishlist");
      return;
    }

    if (isInWishlist.value(product.id)) {
      deleteWishlistItem(product.id);
    } else {
      addToWishlist(product.id);
    }
  };

  const getWishLists = computed(() => wishlistItems.value);

  return {
    loading,
    getWishLists,
    wishlistItems,
    wishlistCount,
    isInWishlist,
    toggleWishlist,
    fetchWishlistItems,
    deleteWishlistItem,
  };
});
