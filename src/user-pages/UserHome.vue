<script setup>
import { ref } from "vue";
import UserNavbar from "../user_compoenents/UserNavbar.vue";
import UserHeader from "../assets/img/BackgroundUserHeader.png";
import Hotdeals from "../user_compoenents/Hotdeals.vue";
import HotDealsCard from "../user_compoenents/HotDealsCard.vue";
import DiscountCard from "../user_compoenents/DiscountCard.vue";
</script>

<template>
  <UserNavbar />

  <header class="font-inter p-3">
    <div
      class="w-full md:h-70 bg-center bg-cover text-white rounded-md"
      :style="{ backgroundImage: `url(${UserHeader})` }"
    >
      <div class="flex flex-col gap-[8px] p-10 px-20">
        <span class="text-midOrange font-black"
          >WELCOME TO CASA PLAZE MARKETPLACE</span
        >
        <b class="text-4xl"
          >Shop Local, <br />
          <span class="text-midOrange">Support Local</span>
        </b>
        <p class="text-[12px]">
          Discover quality product from our local sellers.
          <br />
          Shop with trust and buy project that you must.
        </p>
        <button
          class="bg-midOrange p-1 rounded-full w-40 text-[15px] font-semibold"
        >
          SHOP NOW →
        </button>
      </div>
    </div>
  </header>

  <main>
    <Hotdeals />
    <HotDealsCard />
    <DiscountCard />
  </main>
</template>
