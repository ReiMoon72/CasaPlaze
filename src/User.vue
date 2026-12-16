<script setup>
import { useRoute } from "vue-router";
import UserNavbar from "./user_compoenents/UserNavbar.vue";
import UserNavbarBottom from "./user_compoenents/UserNavbarBottom.vue";

const route = useRoute();
</script>

<template>
  <UserNavbar v-if="!route.meta.showUserNavbar" />
  <UserNavbarBottom class="md:hidden" />
  <RouterView />
</template>
