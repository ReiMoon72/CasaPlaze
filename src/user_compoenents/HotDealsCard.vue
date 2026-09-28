<script setup>
import { ref } from "vue";
import imageplaceholder from "../assets/img/placeholderImage.avif";
</script>

<template>
  <main class="font-inter p-2">
    <div class="grid md:grid-cols-4 grid-cols-1 gap-y-5 place-items-center">
      <div class="bg-gray p-2 w-50 text-white flex flex-col rounded-md">
        <!--Image container-->
        <div class="flex flex-col items-center">
          <img
            class="w-30"
            :src="imageplaceholder"
            alt="PlaceHolder For Product Image"
          />
        </div>
        <!--Text area-->
        <div class="flex flex-col items-start justify-start">
          <p class="text-[13px]">Category Area</p>
          <b>Product Name</b>
          <p class="text-[13px]">Product Cost</p>
          <p class="text-[13px]">Review</p>
        </div>
      </div>
    </div>
  </main>
</template>
