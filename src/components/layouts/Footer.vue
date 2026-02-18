<script setup>
import { Icon } from "@iconify/vue";
</script>

<template>
  <!-- a standard footer -->
  <footer class="bg-[#F8F8F8] text-gray-700 py-24">
    <div class="max-w-7xl mx-auto">
      <div class="flex flex-col md:flex-row justify-between items-center gap-8">
        <div class="flex flex-col items-start gap-6">
          <div class="flex space-x-8 text-sm">
            <a
              href="#"
              class="hover:text-gray-400 transition-colors duration-300"
              >Search</a
            >
            <a
              href="#"
              class="hover:text-gray-400 transition-colors duration-300"
              >About Us</a
            >
            <a
              href="#"
              class="hover:text-gray-400 transition-colors duration-300"
              >Contact</a
            >
            <a
              href="#"
              class="hover:text-gray-400 transition-colors duration-300"
              >Policy</a
            >
            <a
              href="#"
              class="hover:text-gray-400 transition-colors duration-300"
              >FAQs</a
            >
          </div>
          <div>
            <p class="text-sm">
              &copy; 2024 LezaBuy. All rights reserved. | (+00) 123 567990 |
              contact@lezabuy.com
            </p>
          </div>
        </div>
        <div class="flex items-center gap-4">
          <a
            href="#"
            class="text-gray-500 hover:text-gray-700 transition-colors duration-300"
          >
            <Icon icon="mdi:facebook" class="text-2xl" />
          </a>
          <a
            href="#"
            class="text-gray-500 hover:text-gray-700 transition-colors duration-300"
          >
            <Icon icon="mdi:twitter" class="text-2xl" />
          </a>
          <a
            href="#"
            class="text-gray-500 hover:text-gray-700 transition-colors duration-300"
          >
            <Icon icon="mdi:instagram" class="text-2xl" />
          </a>
          <a
            href="#"
            class="text-gray-500 hover:text-gray-700 transition-colors duration-300"
          >
            <Icon icon="mdi:linkedin" class="text-2xl" />
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>

<style lang=""></style>
