<script setup>
import Breadcrumb from "@/components/ui/Breadcrumb.vue";
import { useCounterStore } from "@/stores/counter";
import { useUIStore } from "@/stores/ui";
import { Icon } from "@iconify/vue";

const uiStore = useUIStore();
const countStore = useCounterStore();

const increment = () => {
  countStore.updateCounter("increment");
};
const decrement = () => {
  countStore.updateCounter("decrement");
};
</script>

<template>
  <div>
    <Breadcrumb />
    <div class="max-w-7xl mx-auto mt-16">
      <div class="flex items-start gap-8 mb-4 py-4">
        <div class="w-full h-150 md:w-1/2">
          <img
            src="https://lezada-demo.myshopify.com/cdn/shop/products/6_0987b29b-7d07-40ae-99e1-69ded5aa2dc0_360x.jpg?v=1551177267"
            alt="product name"
            class="w-full h-full object-cover"
          />
        </div>
        <div class="w-full md:w-1/2 space-y-6">
          <h3 class="text-2xl text-gray-700">Product Name</h3>
          <p class="text-gray-400">
            <span>Availability: </span>
            <span class="text-red-600 font-medium">2 in stock</span>
          </p>
          <p class="text-black font-semibold text-lg">$29.99</p>

          <p class="mt-2 text-gray-600">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
            efficitur, nisl nec tincidunt lacinia, nunc est fermentum ligula, a
            bibendum metus nisl at odio. Lorem ipsum dolor sit amet, consectetur
            adipiscing elit. Sed efficitur, nisl nec tincidunt lacinia, nunc est
            fermentum ligula, a bibendum metus nisl at odio.
          </p>
          <div class="flex gap-4">
            <!-- counter -->
            <div class="flex items-center">
              <p class="mr-16">Quantity:</p>
              <div class="flex items-center border-b border-gray-300 pb-2">
                <button
                  @click="decrement"
                  class="px-3 py-1 hover:bg-gray-100 transition cursor-pointer"
                >
                  <Icon icon="mdi:minus" class="text-lg" />
                </button>
                <span class="px-4">{{ countStore.count }}</span>
                <button
                  @click="increment"
                  class="px-3 py-1 hover:bg-gray-100 transition cursor-pointer"
                >
                  <Icon icon="mdi:plus" class="text-lg" />
                </button>
              </div>
            </div>
          </div>
          <!-- add to cart -->
          <div class="mt-8 flex items-center gap-4">
            <button
              @click="uiStore.toggleWishlist(uiStore.quickViewProduct)"
              class="w-full lg:w-1/2 bg-gray-900 text-white py-3 px-6 hover:bg-gray-800 transition cursor-pointer"
            >
              ADD TO CART
            </button>
            <button
              @click="handleWishlistToggle"
              class="bg-white px-3 py-3 border border-gray-300 shadow hover:scale-110 transition-all cursor-pointer"
            >
              <Icon
                :icon="isInWishlist ? 'mdi:heart' : 'mdi:heart-outline'"
                class="text-xl"
              />
            </button>
          </div>
          <!-- buy button is only clickable when checkbox is checked -->
          <div class="mt-4 flex items-center gap-2">
            <input
              type="checkbox"
              id="terms"
              v-model="uiStore.isAcceptedTerms"
              class="mr-2 leading-tight"
            />
            <label for="terms" class="text-gray-600"
              >I agree to the terms and conditions</label
            >
          </div>
          <div class="mt-4">
            <button
              :disabled="!uiStore.isAcceptedTerms"
              class="w-full bg-[#F4E4A3] text-gray-500 py-2 px-6 hover:bg-[#F4E4A3]/90 transition cursor-pointer disabled:opacity-50"
            >
              BUY IT NOW
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang=""></style>
