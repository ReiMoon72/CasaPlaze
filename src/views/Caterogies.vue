<script setup>
import { ref } from "vue";
import ProductCard from "../pages/ProductCard.vue";
</script>

<template>
  <header class="font-inter p-2">
    <div class="flex flex-col p-2">
      <b class="text-4xl">All Categories</b>
      <p class="text-[13px]">Browse All the product categories and find what you need.</p>
    </div>
  </header>

  <main>
    <ProductCard />
  </main>
</template>
