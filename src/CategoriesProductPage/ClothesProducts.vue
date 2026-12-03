<script setup>
import { ref } from "vue";
import ClotchesNavbar from "../category-components/ClotchesNavbar.vue";
import ClothesProductCard from "../category-components/ClothesProductCard.vue";
import ClothesHeader from "../category-components/ClothesHeader.vue";
</script>

<template>
  <ClotchesNavbar />
  <ClothesHeader />
  <ClothesProductCard />
</template>
