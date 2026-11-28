<script setup>
import { ref } from "vue";
import AutomovtiveImage from "../assets/img/Automotive.jpg";
</script>

<template>
  <main>
    <div
      class="grid md:grid-cols-3 grid-cols-1 gap-5 place-content-between place-items-center p-3"
    >
      <div class="bg-amber-100 p-2 w-fit flex flex-col gap-2">
        <img class="w-50 rounded-xl" :src="AutomovtiveImage" alt="" />
        <div class="flex flex-col items-baseline gap-2">
          <b>Automotive Items</b>
          <b>Category: <span class="font-semibold">School</span></b>
          <b>Available Stock: <span class="font-normal">12</span></b>
          <button
            class="cursor-pointer border border-black p-1.5 w-30 rounded-md font-semibold"
          >
            View Item
          </button>
        </div>
      </div>
    </div>
  </main>
</template>
