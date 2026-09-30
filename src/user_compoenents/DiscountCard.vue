<script setup>
import { ref } from "vue";
</script>

<template>
  <main class="font-inter p-2 text-white">
    <div class="bg-navy md:w-full md:h-38 w-90 h-46 rounded-md">
      <div class="flex flex-col p-3 gap-3">
        <div class="flex flex-col gap-[2px]">
          <b class="text-3xl">Discounted Product For This Week!</b>
          <p class="text-[12px]">Buy discounted products with great deals</p>
          <p class="text-[12px]">Up to 15% to 20% off sales this WEEK!!</p>
        </div>
        <div>
          <button class="bg-midOrange p-1.5 w-35 rounded-md cursor-pointer">SHOP NOW →</button>
        </div>
      </div>
    </div>
  </main>
</template>
