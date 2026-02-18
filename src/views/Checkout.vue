<script setup>
import { Icon } from "@iconify/vue";
</script>

<template>
  <div class="">
    <div class="border-b border-gray-300">
      <div
        class="flex flex-col items-center lg:justify-between py-4 gap-4 lg:flex-row max-w-5xl mx-auto"
      >
        <p class="font-medium text-xl">
          Lezabuy - No1. E-commerce Platform for all you needs
        </p>
        <!-- shopping bag icon -->
        <button
          class="text-black hover:text-gray-700 transition cursor-pointer"
        >
          <Icon icon="mdi:shopping" class="text-2xl" />
        </button>
      </div>
    </div>
    <div class="grid grid-cols-1 lg:grid-cols-2 w-full max-w-5xl mx-auto">
      <!-- left col -->
      <div class="border-r border-gray-300 py-8 pr-8 max-h-screen">
        <!-- name tag and email address -->
        <div
          class="flex items-center justify-between border-b border-gray-300 pb-4 mb-8"
        >
          <div class="flex items-center gap-2">
            <p
              class="bg-gray-200 flex items-center justify-center rounded-full w-8 h-8"
            >
              G
            </p>
            <p>georgeudonte@gmail.com</p>
          </div>
          <button
            class="text-gray-500 hover:text-gray-700 transition cursor-pointer text-xs"
          >
            Signout
          </button>
        </div>
        <div class="mb-8">
          <p class="mb-4 text-xl font-medium">Delivery</p>
          <!-- billing address -->
          <form>
            <!-- name, last name -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <input
                  type="text"
                  id="firstName"
                  placeholder="First Name"
                  class="w-full border text-sm placeholder:text-sm border-gray-300 rounded px-4 py-4 focus:outline-none focus:border-gray-500"
                />
              </div>
              <div>
                <input
                  type="text"
                  id="lastName"
                  placeholder="Last Name"
                  class="w-full border text-sm placeholder:text-sm border-gray-300 rounded px-4 py-4 focus:outline-none focus:border-gray-500"
                />
              </div>
            </div>
            <!-- adddress -->
            <div class="mb-4">
              <input
                type="text"
                id="address"
                placeholder="Enter your billing address"
                class="w-full border text-sm placeholder:text-sm border-gray-300 rounded px-4 py-4 focus:outline-none focus:border-gray-500"
              />
            </div>
            <!-- apartment -->
            <div class="mb-4">
              <input
                type="text"
                id="apartment"
                placeholder="Apartment, suite, etc. (optional)"
                class="w-full border text-sm placeholder:text-sm border-gray-300 rounded px-4 py-4 focus:outline-none focus:border-gray-500"
              />
            </div>
            <!-- city, state, zip code -->
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div>
                <input
                  type="text"
                  id="city"
                  placeholder="City"
                  class="w-full border text-sm placeholder:text-sm border-gray-300 rounded px-4 py-4 focus:outline-none focus:border-gray-500"
                />
              </div>
              <div>
                <input
                  type="text"
                  id="state"
                  placeholder="State"
                  class="w-full border text-sm placeholder:text-sm border-gray-300 rounded px-4 py-4 focus:outline-none focus:border-gray-500"
                />
              </div>
              <div>
                <input
                  type="text"
                  id="zip"
                  placeholder="Zip Code"
                  class="w-full border text-sm placeholder:text-sm border-gray-300 rounded px-4 py-4 focus:outline-none focus:border-gray-500"
                />
              </div>
            </div>
            <div class="mt-8">
              <button
                class="w-full bg-gray-900 text-gray-100 py-4 px-8 hover:bg-gray-800 transition cursor-pointer rounded"
              >
                Complete order
              </button>
            </div>
          </form>
        </div>
      </div>
      <div class="bg-[#FAFAFA] p-8">
        <!-- cart items -->
        <div class="space-y-4">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-4">
              <div class="flex items-center gap-4 relative">
                <img
                  src="https://lezada-demo.myshopify.com/cdn/shop/products/6_0987b29b-7d07-40ae-99e1-69ded5aa2dc0_360x.jpg?v=1551177267"
                  alt="product name"
                  class="w-16 h-16 object-cover rounded-lg shadow-xs"
                />
                <p
                  class="absolute -top-2 left-14 bg-gray-900 text-white rounded w-6 h-6 text-sm flex items-center justify-center"
                >
                  3
                </p>
              </div>
              <p class="mt-2 text-sm">Product Name</p>
            </div>
            <p class="text-sm">$29.99</p>
          </div>
        </div>
        <!-- subtotal -->
        <div class="flex justify-between mt-8">
          <p class="text-sm">Subtotal</p>
          <p class="text-sm">$89.97</p>
        </div>
        <!-- shipping -->
        <div class="flex justify-between mt-2">
          <p class="text-sm">Shipping · <span>5</span> Items</p>
          <p class="text-sm text-gray-600">Enter Shipping address</p>
        </div>

        <!-- total -->
        <div class="flex justify-between mt-8">
          <p class="font-medium text-xl">Total</p>
          <p class="font-medium text-xl">$101.36</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang=""></style>
