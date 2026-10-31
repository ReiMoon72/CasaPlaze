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
    </div>
  </header>

  <main>
    <BlogCards />
  </main>
</template>
