<script setup>
import { ref } from "vue";
import SellerNavbar from "./SellerComponent/SellerNavbar.vue";
import { useRoute } from "vue-router";

const route = useRoute();
</script>

<template>
  <SellerNavbar v-if="!route.meta.sellerNavbars" />
  <RouterView />
</template>
