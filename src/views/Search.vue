<script setup>
import Breadcrumb from "@/components/ui/Breadcrumb.vue";
import { useProductStore } from "@/stores/product";
import { Icon } from "@iconify/vue";
import { onMounted } from "vue";

const store = useProductStore();
onMounted(() => {
  store.fetchProducts("");
});
</script>

<template>
  <div>
    <Breadcrumb />
    <div class="max-w-5xl mx-auto py-12">
      <p class="text-xl text-center py-4">
        Search for products on our site || Your search for "man" revealed the
        following:
      </p>
      <!-- input -->
      <div class="py-4 relative w-full">
        <input
          type="text"
          placeholder="Search our store"
          class="w-full border-b border-gray-300 placeholder:text-xl placeholder:text-gray-200 text-xl focus:outline-none focus:border-gray-500 py-2"
        />
        <button
          class="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer"
        >
          <Icon
            icon="mdi:magnify"
            class="text-2xl text-gray-200 hover:text-gray-500 transition duration-300"
          />
        </button>
      </div>

      <!-- display search results here a container for image, title, price, description -->
      <div class="space-y">
        <div class="flex items-start gap-8 mb-4 py-4">
          <img
            src="https://lezada-demo.myshopify.com/cdn/shop/products/6_0987b29b-7d07-40ae-99e1-69ded5aa2dc0_360x.jpg?v=1551177267"
            alt="product name"
            class="w-72 h-84 object-cover"
          />
          <div class="flex-1">
            <h3 class="text-xl">Product Name</h3>
            <p class="text-gray-400">$29.99</p>
            <p class="mt-2 text-gray-600">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
              efficitur, nisl nec tincidunt lacinia, nunc est fermentum ligula,
              a bibendum metus nisl at odio. Lorem ipsum dolor sit amet,
              consectetur adipiscing elit. Sed efficitur, nisl nec tincidunt
              lacinia, nunc est fermentum ligula, a bibendum metus nisl at odio.
            </p>
          </div>
          <button class="p-1 text-gray-500 hover:text-red-500 cursor-pointer">
            <Icon icon="mdi:close" class="text-sm" />
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang=""></style>
