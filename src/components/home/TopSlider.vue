<template>
  <section id="top-slider" class="relative w-full overflow-hidden py-10">
    <!-- Slider track -->
    <div class="flex items-center justify-center">
      <Motion
        tag="div"
        class="flex items-center gap-48"
        :animate="{ x: trackX }"
        :transition="{ type: 'spring', stiffness: 120, damping: 20 }"
      >
        <div
          v-for="slide in heroSlides"
          :key="slide.id"
          class="relative shrink-0 w-150 h-84 overflow-hidden rounded-xl"
        >
          <img
            :src="slide.image"
            :alt="slide.title"
            class="h-full w-full object-cover"
          />

          <div
            class="absolute inset-0 flex flex-col items-start gap-4 justify-center text-center p-8"
          >
            <p class="text-[#777] mb-8 text=xl font-bold">ACCESSORIES</p>
            <h1 class="text-2xl md:text-2xl font-medium mb-4 text-black">
              {{ slide.title }}
            </h1>
            <button
              class="bg-black text-white px-6 py-3 hover:bg-gray-800 transition"
            >
              Shop Now
            </button>
          </div>
        </div>
      </Motion>
    </div>

    <!-- Left arrow -->
    <button
      @click="prev"
      class="absolute left-54 top-1/2 -translate-y-1/2 z-10 cursor-pointer"
    >
      <Icon
        icon="mdi:chevron-left"
        class="text-[150px] text-black hover:scale-110 transition"
      />
    </button>

    <!-- Right arrow -->
    <button
      @click="next"
      class="absolute right-54 top-1/2 -translate-y-1/2 z-10 cursor-pointer"
    >
      <Icon
        icon="mdi:chevron-right"
        class="text-[150px] text-black hover:scale-110 transition"
      />
    </button>
  </section>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from "vue";
import { Motion } from "motion-v";
import { Icon } from "@iconify/vue";
import { heroSlides } from "@/constants/heroSlides";

const index = ref(0);
let interval = null;

// distance = slide width + gap
const SLIDE_WIDTH = 600; // w-150 (~600px)
const GAP = 32; // gap-8

const trackX = computed(() => {
  return -(index.value * (SLIDE_WIDTH + GAP));
});

const next = () => {
  index.value = (index.value + 1) % heroSlides.length;
  resetAutoplay();
};

const prev = () => {
  index.value = (index.value - 1 + heroSlides.length) % heroSlides.length;
  resetAutoplay();
};

const startAutoplay = () => {
  interval = setInterval(() => {
    next();
  }, 3000);
};

const resetAutoplay = () => {
  clearInterval(interval);
  startAutoplay();
};

onMounted(startAutoplay);
onBeforeUnmount(() => clearInterval(interval));
</script>
