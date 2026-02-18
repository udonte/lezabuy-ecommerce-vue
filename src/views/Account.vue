<script setup>
import Breadcrumb from "@/components/ui/Breadcrumb.vue";
import { useAuthStore } from "@/stores/auth";
import { useRouter } from "vue-router";
const auth = useAuthStore();
const router = useRouter();
const handleLogout = () => {
  auth.logout();
  router.push("/login");
};
</script>

<template>
  <div class="">
    <Breadcrumb />
    <div class="max-w-7xl mx-auto px-4 py-20">
      <div
        class="border-b border-gray-200 flex items-center justify-between mb-8"
      >
        <h1 class="text-4xl mb-8">My Account</h1>
        <button class="cursor-pointer hover:text-red-500" @click="handleLogout">
          Logout
        </button>
      </div>
      <p class="text-gray-600 mb-4">
        Hi, <span class="font-medium text-xl">{{ auth.user?.name }}</span> ,
        welcome to your account dashboard. Here you can manage your orders, view
        your wishlist, and update your profile information.
      </p>
      <div>
        <h2 class="text-2xl mb-4">Address</h2>
        <p class="text-gray-600">
          {{ auth.getUser?.address || `Address has not been added` }}
        </p>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
        <!-- Orders Section -->
        <div>
          <h2 class="text-2xl mb-4">Order History</h2>
          <p class="text-gray-600">
            You have no orders yet. Start shopping to see your orders here!
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang=""></style>
