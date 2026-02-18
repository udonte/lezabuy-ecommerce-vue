<script setup>
import { computed } from "vue";
import { useRoute, useRouter } from "vue-router";

const route = useRoute();
const router = useRouter();

// Generate breadcrumbs from current route
const breadcrumbs = computed(() => {
  // Split the path into segments
  const pathSegments = route.path
    .split("/")
    .filter((segment) => segment !== "");

  // Build breadcrumb items
  const items = [];
  let currentPath = "";

  // Add home as first item
  items.push({
    title: "Home",
    path: "/",
    isLast: pathSegments.length === 0,
  });

  // Build remaining items
  pathSegments.forEach((segment, index) => {
    currentPath += `/${segment}`;
    const isLast = index === pathSegments.length - 1;

    // Format the title (capitalize and replace hyphens)
    const title = segment
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");

    items.push({
      title,
      path: currentPath,
      isLast,
    });
  });

  return items;
});

const navigate = (path) => {
  router.push(path);
};
</script>

<template>
  <nav aria-label="Breadcrumb" class="py-8 px-24 bg-gray-200">
    <ol class="flex items-center space-x-2">
      <li
        v-for="(item, index) in breadcrumbs"
        :key="item.path"
        class="flex items-center"
      >
        <!-- Separator (except for first item) -->
        <span v-if="index > 0" class="mx-2 text-gray-400">/</span>

        <!-- Breadcrumb item -->
        <template v-if="!item.isLast">
          <button
            @click="navigate(item.path)"
            class="text-gray-600 hover:text-gray-900 transition-colors cursor-pointer"
          >
            {{ item.title }}
          </button>
        </template>

        <!-- Current page (last item) -->
        <span
          v-else
          class="text-gray-900 font-medium cursor-pointer"
          aria-current="page"
        >
          {{ item.title }}
        </span>
      </li>
    </ol>
  </nav>
</template>
