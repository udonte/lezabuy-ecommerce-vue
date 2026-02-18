<script setup>
import Breadcrumb from "@/components/ui/Breadcrumb.vue";
import { useCounterStore } from "@/stores/counter";
import { useUIStore } from "@/stores/ui";
import { Icon } from "@iconify/vue";
import { useRouter } from "vue-router";

const uiStore = useUIStore();
const countStore = useCounterStore();

const increment = () => {
  countStore.updateCounter("increment");
};
const decrement = () => {
  countStore.updateCounter("decrement");
};

const router = useRouter();
</script>

<template>
  <div>
    <Breadcrumb />
    <!-- table -->
    <div class="max-w-7xl w-full mx-auto mt-24 py-8">
      <table class="min-w-full border-collapse block md:table">
        <thead class="block md:table-header-group">
          <tr class="border border-gray-300 md:table-row">
            <th
              class="text-gray-600 uppercase font-normal md:border md:border-gray-300 text-center block md:table-cell p-4"
              colspan="2"
            >
              Product
            </th>
            <th
              class="text-gray-600 uppercase font-normal md:border md:border-gray-300 text-center block md:table-cell p-4"
            >
              Price
            </th>
            <th
              class="text-gray-600 uppercase font-normal md:border md:border-gray-300 text-center block md:table-cell p-4"
            >
              Quantity
            </th>

            <th
              class="text-gray-600 uppercase font-normal md:border md:border-gray-300 text-center block md:table-cell p-4"
            >
              {{ "" }}
            </th>
          </tr>
        </thead>
        <tbody class="block md:table-row-group">
          <tr class="border border-gray-300 md:border-none block md:table-row">
            <td
              class="p-2 md:border md:border-gray-300 text-center md:table-cell"
            >
              <div class="flex items-center justify-center">
                <img
                  src="https://lezada-demo.myshopify.com/cdn/shop/products/6_0987b29b-7d07-40ae-99e1-69ded5aa2dc0_360x.jpg?v=1551177267"
                  alt="product name"
                  class="w-20 h-28 object-cover"
                />
              </div>
            </td>

            <td
              class="p-2 md:border md:border-gray-300 text-center block md:table-cell text-gray-500"
            >
              Product Name
            </td>
            <td
              class="p-2 md:border md:border-gray-300 text-center block md:table-cell"
            >
              <span class="text-gray-700">$29.99</span>
            </td>
            <td
              class="p-2 md:border md:border-gray-300 text-center block md:table-cell"
            >
              <div class="flex items-center justify-center w-1/2 mx-auto">
                <div class="flex items-center border-b border-gray-300 pb-2">
                  <button
                    @click="decrement"
                    class="px-3 py-1 hover:bg-gray-100 transition cursor-pointer"
                  >
                    <Icon icon="mdi:minus" class="text-lg" />
                  </button>
                  <span class="px-4 w-8 h-8 flex items-center justify-center">{{
                    countStore.count
                  }}</span>
                  <button
                    @click="increment"
                    class="px-3 py-1 hover:bg-gray-100 transition cursor-pointer"
                  >
                    <Icon icon="mdi:plus" class="text-lg" />
                  </button>
                </div>
              </div>
            </td>
            <td
              class="p-2 md:border md:border-gray-300 text-center block md:table-cell"
            >
              <!-- delete icon -->
              <button
                class="text-gray-500 transition border border-gray-400 px-4 py-4 hover:text-red-700 hover:border-red-700 cursor-pointer"
              >
                <Icon icon="mdi:close" class="text-lg" />
              </button>
            </td>
          </tr>
          <!-- more rows... -->
        </tbody>
      </table>

      <!-- actions -->
      <div
        class="flex flex-col md:flex-row items-center gap-2 mt-8 justify-end border-b border-gray-300 py-8"
      >
        <button
          class="w-fit bg-gray-900 text-white py-3 px-12 hover:bg-white hover:text-gray-900 hover:border-gray-900 hover:border transition cursor-pointer"
        >
          UPDATE CART
        </button>
        <button
          class="w-fit bg-gray-900 text-white py-3 px-12 hover:bg-white hover:text-gray-900 transition cursor-pointer hover:border-gray-900 hover:border"
        >
          CONTINUE SHOPPING
        </button>
        <button
          class="w-fit bg-gray-900 text-white py-3 px-12 hover:bg-white hover:text-gray-900 transition cursor-pointer hover:border-gray-900 hover:border"
        >
          CLEAR CART
        </button>
      </div>

      <!-- cart summary -->
      <div class="grid grid-cols-1 lg:grid-cols-2 mt-16 lg:mt-28 gap-8">
        <!-- delivery date and time -->
        <div class="space-y-4">
          <p class="text-2xl mb-8">Pick a delivery date and Time</p>
          <!-- date -->
          <div class="mt-4 w-full md:w-1/2 space-y-4">
            <input
              type="date"
              class="w-full border border-gray-300 p-3 rounded focus:outline-none focus:ring-2 focus:ring-gray-400 shadow-sm inset-3"
            />
            <input
              type="text"
              placeholder="Write delivery time (e.g., 10:00 AM)"
              class="w-full border border-gray-300 p-3 rounded focus:outline-none focus:ring-2 focus:ring-gray-400 shadow-sm inset-3"
            />
          </div>
          <p class="text-sm text-gray-600 mt-4 w-full lg:w-3/4">
            Pick delivery date and time as you choose. Delivery Time takes place
            between 12PM - 4PM MON-FRI AND 8AM-11AM SAT.
          </p>
        </div>
        <!-- order summary -->
        <div class="bg-[#F7F7F7] p-8 md:p-16 text-gray-800">
          <p class="text-center text-2xl lg:text-4xl mb-8">Cart Totals</p>
          <table class="min-w-full border-collapse block md:table">
            <tbody class="block md:table-row-group">
              <tr
                class="border border-gray-300 md:border-none block md:table-row"
              >
                <td
                  class="px-2 py-4 md:border md:border-gray-300 md:table-cell uppercase"
                >
                  Subtotal
                </td>
                <td
                  class="p-2 md:border md:border-gray-300 text-right block md:table-cell"
                >
                  <span class="text-gray-700">$29.99</span>
                </td>
              </tr>
              <tr
                class="border border-gray-300 md:border-none block md:table-row"
              >
                <td
                  class="px-2 py-4 md:border md:border-gray-300 md:table-cell uppercase"
                >
                  Total
                </td>
                <td
                  class="p-2 md:border md:border-gray-300 text-right block md:table-cell"
                >
                  <span class="text-gray-700">$29.99</span>
                </td>
              </tr>
            </tbody>
          </table>
          <div class="mt-8 flex flex-col items-center gap-2">
            <div class="mt-4 flex items-center gap-2">
              <input
                type="checkbox"
                id="terms"
                v-model="uiStore.isAcceptedTerms"
                class="leading-tight"
              />
              <label for="terms" class="text-gray-600"
                >I agree to the terms and conditions</label
              >
            </div>
            <div class="mt-4">
              <button
                :disabled="!uiStore.isAcceptedTerms"
                class="w-full bg-red-700 text-gray-100 py-2 px-8 hover:bg-red-800 transition cursor-pointer disabled:opacity-50"
                @click="router.push('/checkout')"
              >
                PROCEED TO CHECKOUT
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang=""></style>
