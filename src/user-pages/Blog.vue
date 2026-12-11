<script setup>
import { ref } from "vue";
import UserNavbar from "../user_compoenents/UserNavbar.vue";
import BlogCards from "../user_compoenents/BlogCards.vue";
import { useRoute } from "vue-router";

const route = useRoute();
</script>

<template>
  <UserNavbar v-if="!route.meta.showUserNavbar" />
  <header class="font-inter bg-navy w-full h-60 text-white p-12">
    <div class="flex flex-col gap-2">
      <b class="text-4xl">BLOG</b>
      <p>
        Read everyday news about Casa Plaze, <br />
        be inform what is the latest news, and <br />
        be inform for the sales and deals!!
      </p>
      <select class="border-[2px] w-fit p-2 rounded-full">
        <option class="text-black" value="">Select blog role</option>
        <option class="text-black" value="">Admin</option>
        <option class="text-black" value="">Seller</option>
      </select>
    </div>
  </header>

  <main>
    <BlogCards />
  </main>
</template>
