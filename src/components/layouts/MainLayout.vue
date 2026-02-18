<template>
  <div class="min-h-screen flex flex-col">
    <Header />
    <main class="flex-1 mt-20">
      <RouterView />
    </main>
    <Footer />
  </div>
</template>

<script>
import Header from "@/components/layouts/Header.vue";
import Footer from "./Footer.vue";
import { RouterView } from "vue-router";
export default {
  name: "MainLayout",
  components: {
    Header,
    Footer,
    RouterView,
  },
};
</script>
