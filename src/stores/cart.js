import { defineStore } from "pinia";
import { computed, ref } from "vue";

import api from "@/helpers/axios";
import { toast } from "vue3-toastify";

export const useCartStore = defineStore("cart", () => {
  const cartItems = ref([]);

  const addToCart = async (payload) => {
    try {
      const response = await api.post(`/cart/add`, payload);
      console.log(response.data.data);
      fetchCartItems();
    } catch (error) {
      console.log(error);
    }
  };
  const updateCart = async (payload) => {
    const response = await api.put(`/cart/${payload.id}`, payload);
    fetchCartItems();
    console.log(response);
  };
  const fetchCartItems = async () => {
    const response = await api.get("/cart");
    cartItems.value = response.data.data;
  };
  const deleteCartItem = async (id) => {
    try {
      const response = await api.delete(`/cart/${id}`);
      fetchCartItems();
      toast.success("Item has been removed from cart");
      console.log(response?.data);
    } catch (error) {
      console.log(error);
    }
  };
  const getCartItems = computed(() => cartItems.value);

  return {
    cartItems,
    addToCart,
    getCartItems,
    fetchCartItems,
    deleteCartItem,
    updateCart,
  };
});
