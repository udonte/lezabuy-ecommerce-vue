<template>
  <section class="max-w-7xl mx-auto p-6">
    <h1 class="text-2xl font-medium capitalize">
      {{ category }}
    </h1>
  </section>
</template>

<script setup>
import { useRoute } from "vue-router";
const { params } = useRoute();
const category = params.category;
</script>
