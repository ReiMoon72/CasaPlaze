<script setup>
import { ref } from "vue";
import SunSetBackground from "../assets/image-seller/BackgroundSunSets.png";
import SellerData from "../SellerComponent/SellerData.vue";
import RecentOrsders from "../SellerComponent/RecentOrsders.vue";
import QuickLinks from "../SellerComponent/QuickLinks.vue";
</script>

<template>
  <header
    class="font-inter w-full md:h-60 bg-center bg-cover p-10 text-white"
    :style="{ backgroundImage: `url(${SunSetBackground})` }"
  >
    <div class="">
      <div class="flex flex-col p-10 gap-2">
        <b class="text-4xl">Welcome Seller</b>
        <p class="text-[12px]">
          Dashboard will provide you the data you need <br />
          about your business.
        </p>
      </div>
    </div>
  </header>

  <main>
    <SellerData />
    <div class="flex justify-between p-10">
      <RecentOrsders />
      <QuickLinks />
    </div>
  </main>
</template>
