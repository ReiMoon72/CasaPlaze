<script setup>
import { ref } from "vue";
import SunSetBackground from "../assets/image-seller/BackgroundSunSets.png";
import { Pen } from "@lucide/vue";
import SellerBoard from "../SellerComponent/SellerBoard.vue";
import StoreTables from "../SellerComponent/StoreTables.vue";
import QuickLinks from "../SellerComponent/QuickLinks.vue";
</script>

<template>
  <main class="font-inter p-5 text-white">
    <div
      class="flex flex-col gap-2 p-15 w-full md:h-60 bg-center bg-cover rounded-xl"
      :style="{ backgroundImage: `url(${SunSetBackground})` }"
    >
      <div>
        <b class="text-3xl">Store Name</b>
        <p>Store Little Name</p>
      </div>
      <!--Button-->
      <div>
        <button
          class="flex items-center gap-2 bg-white text-black p-2 rounded-md cursor-pointer"
        >
          <Pen size="20" /> Edit Store
        </button>
      </div>
    </div>
  </main>

  <main>
    <SellerBoard />
    <div class="flex justify-around p-5">
      <StoreTables />
      <QuickLinks />
    </div>
  </main>
</template>
