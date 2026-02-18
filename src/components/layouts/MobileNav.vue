<template>
  <Motion
    v-if="open"
    class="fixed inset-0 z-50 bg-white p-6"
    v-bind="dropdownMotion"
  >
    <div class="flex justify-between mb-6">
      <p class="text-xl font-medium">Menu</p>
      <Icon icon="mdi:close" class="text-2xl" @click="$emit('close')" />
    </div>

    <input
      type="text"
      placeholder="Search our store"
      class="mb-6 w-full rounded bg-gray-100 px-4 py-3"
    />

    <ul class="space-y-4">
      <li v-for="item in navigation" :key="item.label">
        <div
          class="flex justify-between items-center"
          @click="toggle(item.label)"
        >
          <span>{{ item.label }}</span>
          <Icon v-if="item.children" icon="mdi:plus" />
        </div>

        <Motion
          v-if="expanded === item.label"
          class="ml-4 mt-2 space-y-2"
          v-bind="dropdownMotion"
        >
          <RouterLink
            v-for="child in flatChildren(item)"
            :key="child.label"
            :to="child.to"
            class="block text-gray-500"
            @click="$emit('close')"
          >
            {{ child.label }}
          </RouterLink>
        </Motion>
      </li>
    </ul>
  </Motion>
</template>

<script setup>
import { ref } from "vue";
import { Motion } from "motion-v";
import { Icon } from "@iconify/vue";
import { navigation } from "@/constants/navigation";
import { dropdownMotion } from "@/utils/motionPresets";

defineProps({ open: Boolean });

const expanded = ref(null);

const toggle = (label) => {
  expanded.value = expanded.value === label ? null : label;
};

const flatChildren = (item) => {
  if (!item.children) return [];
  if (item.mega) {
    return item.children.flatMap((g) => g.links);
  }
  return item.children;
};
</script>
