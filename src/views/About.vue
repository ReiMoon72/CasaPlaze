<script setup>
import { ref } from "vue";
import HeaderImage from "../assets/img/HeaderImageAbout.png";
</script>

<template>
  <header class="font-inter p-2">
    <div class="flex justify-around items-center">
      <div class="flex flex-col gap-[5px]">
        <span class="text-midOrange font-bold text-[14px]">ABOUT US</span>
        <p class="font-semibold text-5xl">
          About <br />
          Casa Plaze
        </p>
        <div class="bg-midOrange w-[90px] h-[3px]"></div>
        <p class="text-[12px]">
          We are an online marketplace website dedicated to bring <br />
          ans serve you quality products, great prices, and seamless shopping
          <br />
          experience you can trust.
        </p>
      </div>
      <img class="w-150" :src="HeaderImage" alt="HeaderImage" />
    </div>
  </header>
</template>
