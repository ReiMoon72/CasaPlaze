<script setup>
import { ref } from "vue";
import UserNavbar from "../user_compoenents/UserNavbar.vue";
import DealsImg from "../assets/img/DealsImage.png";
import DealsCard from "../user_compoenents/DealsProductCard.vue";
</script>

<template>
  <UserNavbar />
  <main
    class="font-inter w-full md:h-70 bg-center bg-cover p-10"
    :style="{ backgroundImage: `url(${DealsImg})` }"
  >
    <div class="flex flex-col p-10 gap-[5px]">
      <b class="text-6xl">DEALS</b>
      <b class="text-[13px]">Limited Time Offers!!</b>
      <p class="text-[12px]">
        Big savings, better Finds. <br />
        Limited time offers, don't miss out.
      </p>
    </div>
  </main>

  <main>
    <DealsCard />
  </main>
</template>
