<script setup>
import { SquareText, Tag, Truck, Settings } from "@lucide/vue";
import { ref } from "vue";
</script>

<template>
  <nav class="font-inter p-5">
    <div>
      <div class="text-[17px] flex justify-between items-center">
        <router-link
          active-class="underline underline-offset-8 text-midOrange font-bold"
          class="flex items-center gap-2"
        >
          <SquareText /> Basic Informatio
        </router-link>
        <router-link class="flex items-center gap-2"
          ><Tag /> Pricing Stock</router-link
        >
        <router-link class="flex items-center gap-2"
          ><Truck /> Shopping</router-link
        >
        <router-link class="flex items-center gap-2"
          ><Settings /> Additional Settings</router-link
        >
      </div>
    </div>
  </nav>
</template>
