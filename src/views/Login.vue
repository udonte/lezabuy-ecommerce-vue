<script setup>
import { reactive } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "@/stores/auth";

const auth = useAuthStore();
const router = useRouter();

const form = reactive({
  email: "",
  password: "",
});

const handleLogin = async () => {
  try {
    const res = await auth.login(form.email, form.password);
    console.log(res);
    router.push("/");
  } catch (error) {
    console.error(error);
    toast.error(error.response.data.message);
  }
};
</script>

<template>
  <section
    class="min-h-screen flex items-center justify-center bg-gray-50 px-4"
  >
    <div class="w-full max-w-xl bg-[#f3f3f3] p-8 rounded shadow">
      <h1 class="text-3xl mb-3 text-center">Login</h1>
      <p class="mb-6 text-center text-gray-500">
        Please login using account detail bellow.
      </p>

      <form @submit.prevent="handleLogin" class="space-y-4">
        <input
          v-model="form.email"
          type="email"
          placeholder="Email"
          class="w-full border border-gray-300 px-4 py-3 rounded focus:outline-none focus:ring-2 focus:ring-black"
          required
        />

        <input
          v-model="form.password"
          type="password"
          placeholder="Password"
          class="w-full border border-gray-300 px-4 py-3 rounded focus:outline-none focus:ring-2 focus:ring-black"
          required
        />

        <p v-if="auth.error" class="text-sm text-red-500">
          {{ auth.error }}
        </p>
        <div class="flex flex-col md:flex-row items-center justify-between">
          <button
            class="bg-black text-white py-4 px-8 rounded hover:opacity-90 transition w-full md:w-fit text-center"
            :disabled="auth.loading"
          >
            {{ auth.loading ? "SIGNING IN..." : "LOGIN" }}
          </button>
          <div class="text-center mt-4 md:mt-0">
            <RouterLink
              to="/forgot-password"
              class="text-black/90 hover:text-black"
            >
              Forgot your password?
            </RouterLink>
          </div>
        </div>
      </form>

      <div class="mt-4 text-sm">
        Don’t have an account?
        <RouterLink to="/signup" class="font-medium"> Sign up </RouterLink>
      </div>
    </div>
  </section>
</template>
