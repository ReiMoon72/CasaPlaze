<script setup>
import { ref } from "vue";
</script>

<template>
  <nav class="font-inter p-5 bg-black">
    <div
      class="flex justify-between items-center flex-col gap-5 md:flex-row text-white"
    >
      <div class="flex items-center md:flex-row flex-col gap-3 md:gap-10">
        <b class="text-[22px] cursor-pointer">Home Appliances</b>
        <div class="flex gap-3 items-center">
          <button class="cursor-pointer">All</button>
          <button class="cursor-pointer">Newest</button>
          <button class="cursor-pointer">Price</button>
        </div>
      </div>
      <div class="flex gap-5">
        <select
          class="border cursor-pointer p-1.5 rounded-full border-gray bg-medyoGray w-25 text-center"
        >
          <option value="">Sort</option>
          <option value="Lowest - Highest">Lowest - Highest Price</option>
          <option value="Highest - Lowest">Highest - Lowest Price</option>
        </select>
        <select
          class="border cursor-pointer p-1.5 rounded-full border-gray bg-medyoGray"
        >
          <option value="">Filter</option>
          <option value="">Newest</option>
          <option value="">Oldest</option>
        </select>
      </div>
    </div>
  </nav>
</template>
