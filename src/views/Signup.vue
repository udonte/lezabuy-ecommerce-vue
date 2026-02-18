<script setup>
import { reactive } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "@/stores/auth";

const auth = useAuthStore();
const router = useRouter();

const form = reactive({
  first_name: "",
  last_name: "",
  email: "",
  password: "",
});

const handleSignup = async () => {
  try {
    const res = await auth.register(form.email, form.password);
    console.log(res);
    router.push("/login");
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
      <h1 class="text-3xl mb-3 text-center">Create Account</h1>

      <form @submit.prevent="handleSignup" class="space-y-4">
        <div class="grid grid-cols-2 gap-4">
          <input
            v-model="form.first_name"
            placeholder="First name"
            required
            class="w-full border px-4 py-3 rounded focus:outline-none focus:ring-2 focus:ring-black"
            aria-label="first_name"
          />
          <input
            v-model="form.last_name"
            placeholder="Last name"
            required
            class="w-full border px-4 py-3 rounded focus:outline-none focus:ring-2 focus:ring-black"
            aria-label="last_name"
          />
        </div>

        <input
          v-model="form.email"
          type="email"
          placeholder="Email"
          required
          class="w-full border px-4 py-3 rounded focus:outline-none focus:ring-2 focus:ring-black"
          aria-label="email_name"
        />
        <input
          v-model="form.password"
          type="password"
          placeholder="Password"
          required
          class="w-full border px-4 py-3 rounded focus:outline-none focus:ring-2 focus:ring-black"
          aria-label="password"
        />

        <p v-if="auth.error" class="text-sm text-red-500">{{ auth.error }}</p>

        <button
          class="bg-black text-white py-4 w-full"
          :disabled="auth.loading"
        >
          {{ auth.loading ? "CREATING..." : "SIGN UP" }}
        </button>
      </form>

      <p class="mt-4 text-sm text-center">
        Already have an account?
        <RouterLink to="/login" class="font-medium">Login</RouterLink>
      </p>
    </div>
  </section>
</template>

<style scoped></style>
