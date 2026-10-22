<script setup>
import { SquareText, Tag, Truck, Settings } from "@lucide/vue";
import { ref } from "vue";
</script>

<template>
  <nav class="font-inter p-5 shadow-2xl rounded-md border-2 w-100 m-auto">
    <div class="text-[17px] flex justify-between items-center">
      <router-link
        active-class="underline underline-offset-8 text-midOrange font-bold"
        to="/product-form"
        class="flex items-center gap-2"
      >
        <SquareText /> Basic Informatio
      </router-link>
      <router-link
        to="/pricing"
        class="flex items-center gap-2"
        active-class="underline underline-offset-8 text-midOrange font-bold"
        ><Tag /> Pricing Stock</router-link
      >
    </div>
  </nav>
</template>
