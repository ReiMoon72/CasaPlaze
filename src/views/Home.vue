<script setup>
import { ref } from "vue";
import backgroundImage from "../assets/img/backgroundHomeImage.png";
import { ShieldKeyhole, Truck, Award } from "@lucide/vue";
import Categories from "../pages/Categories.vue";
import DiscountPromo from "../pages/DiscountPromo.vue";
import Offers from "../pages/Offers.vue";
</script>

<template>
  <header class="font-inter animate-fade-up">
    <div class="flex justify-between flex-col-reverse md:flex-row">
      <div class="p-5 flex flex-col gap-[2px]">
        <p class="text-midOrange font-semibold">WELCOME TO CASA LAGUERTA</p>
        <b class="text-4xl"
          >Everything you need, <br />
          <span class="text-midOrange">all in one place.</span>
        </b>
        <p class="text-[13px] text-gray-500">
          Discover quality product, great deals, and <br />
          trusted sellers only at Casa Laguerta Marketplace.
        </p>
        <!--For Button-->
        <div class="flex gap-10 items-center py-2">
          <button
            class="bg-midOrange text-white p-[5px] rounded-md cursor-pointer"
          >
            APPLY AS SELLER 
          </button>
          <button class="border-[1px] p-1 rounded-md cursor-pointer">
            CONTACT US
          </button>
        </div>
        <!--icons-->
        <div
          class="flex md:gap-12 md:items-center px-1 md:flex-row flex-col items-start gap-6 flex-wrap"
        >
          <div class="flex items-center gap-2">
            <ShieldKeyhole size="30" />
            <div>
              <b>Secure Payments</b>
              <p class="text-[12px]">100% Secure Transaction</p>
            </div>
          </div>
          <div class="flex items-center gap-2">
            <Truck size="30" />
            <div>
              <b>Fast Delivery</b>
              <p class="text-[12px]">Only in Casa Delivery</p>
            </div>
          </div>
          <div class="flex items-center gap-2">
            <Award size="30" />
            <div>
              <b>Trusted Seller</b>
              <p class="text-[12px]">Quality Product You Can Trust</p>
            </div>
          </div>
        </div>
      </div>
      <!--Image-->
      <div class="md:[clip-path:polygon(20%_0,100%_0,100%_100%,0_100%)]">
        <img class="w-160 h-72" :src="backgroundImage" alt="" />
      </div>
    </div>
  </header>

  <!--Categories Area-->

  <main>
    <Categories />
  </main>

  <main>
    <DiscountPromo />
  </main>

  <main>
    <Offers />
  </main>
</template>
