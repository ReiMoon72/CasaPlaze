<script setup>
import Navbar from "./components/Navbar.vue";
import Footer from "./components/Footer.vue";
import { useRoute } from "vue-router";
import { ref } from "vue";
import BottomNavigation from "./pages/BottomNavigation.vue";

const route = useRoute();
</script>

<template>
  <Navbar v-if="!route.meta.hideNavbar" />
  <BottomNavigation
    class="md:hidden block"
    v-if="!route.meta.hiddenBottomNavbar"
  />
  <RouterView />
  <Footer v-if="!route.meta.hideFooter" />
</template>
