import { defineStore } from "pinia";
import { ref, computed } from "vue";
import api from "@/helpers/axios";

export const useAuthStore = defineStore("auth", () => {
  const token = ref(localStorage.getItem("authToken") || null);
  const user = ref(JSON.parse(localStorage.getItem("user")) || null);
  const loading = ref(false);
  const error = ref(null);

  const setToken = (authToken) => {
    token.value = authToken;
    localStorage.setItem("authToken", authToken);
  };

  const clearToken = () => {
    token.value = null;
    localStorage.removeItem("authToken");
  };

  const setUser = (userData) => {
    user.value = userData;
    localStorage.setItem("user", JSON.stringify(userData));
  };

  const getUser = computed(() => user.value);

  const clearUser = () => {
    user.value = null;
    localStorage.removeItem("user");
  };

  const isAuthenticated = computed(() => token.value !== null);

  // LOGIN
  const login = async (email, password) => {
    loading.value = true;
    error.value = null;

    try {
      const response = await api.post("/login", { email, password });
      setAuthCredentials(response.data);
      return true;
    } catch (err) {
      error.value = err.response?.data?.message || "Login failed";
      console.log(err);
      return false;
    } finally {
      loading.value = false;
    }
  };

  // REGISTER
  const register = async (payload) => {
    loading.value = true;
    error.value = null;
    try {
      const response = await api.post("/register", payload);
      setAuthCredentials(response.data);
      return true;
    } catch (err) {
      error.value = err.response?.data?.message || "Registration failed";
      return false;
    } finally {
      loading.value = false;
    }
  };

  const setAuthCredentials = (data) => {
    setToken(data.token);
    setUser(data.user);
  };

  // FORGOT PASSWORD
  const forgotPassword = async (email) => {
    loading.value = true;
    error.value = null;

    try {
      await api.post("/forgot-password", { email });
      return true;
    } catch (err) {
      error.value = err.response?.data?.message || "Something went wrong";
      return false;
    } finally {
      loading.value = false;
    }
  };

  const logout = async () => {
    try {
      await api.post("/logout");
      clearToken();
      clearUser();
    } catch (err) {
      error.value = err.response?.data?.message;
    }
  };

  return {
    token,
    user,
    loading,
    error,
    isAuthenticated,
    getUser,
    login,
    register,
    forgotPassword,
    logout,
  };
});
