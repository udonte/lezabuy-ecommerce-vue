import { defineStore } from "pinia";
import { ref } from "vue";

export const useCounterStore = defineStore("counter", () => {
  const count = ref(1);
  const updateCounter = (type) => {
    if (type === "increment") {
      count.value++;
    } else if (type === "decrement" && count.value > 1) {
      count.value--;
    }
  };

  return { count, updateCounter };
});
