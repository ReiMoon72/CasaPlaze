<script setup>
import { ref } from "vue";
import backgroundImage from "../assets/img/backgroundHomeImage.png";
import { HomeIcon } from "@lucide/vue";
import HomeIcons from "./HomeIcons.vue";
import { useRouter } from "vue-router";

const router = useRouter();

const applySellerBtn = () => {
  router.push("/apply-as-seller");
};

const contactButton = () => {
  router.push("/contact");
};
</script>

<template>
  <header class="font-inter text-white animate-fade-up">
    <div
      class="flex p-10 h-90 justify-between flex-col-reverse md:flex-row"
      :style="{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }"
    >
      <div class="p-5 flex flex-col gap-[2px]">
        <p class="text-midOrange font-semibold">WELCOME TO CASA LAGUERTA</p>
        <b class="text-4xl"
          >Everything you need, <br />
          <span class="text-midOrange">all in one place.</span>
        </b>
        <p class="text-[13px]">
          Discover quality product, great deals, and <br />
          trusted sellers only at Casa Laguerta Marketplace.
        </p>
        <!--For Button-->
        <div class="flex gap-10 items-center py-2">
          <button
            class="bg-midOrange text-white p-[5px] rounded-md cursor-pointer"
            @click="applySellerBtn"
          >
            APPLY AS SELLER
          </button>
          <button
            class="border-[1px] p-1 rounded-md cursor-pointer"
            @click="contactButton"
          >
            CONTACT US
          </button>
        </div>
      </div>
    </div>
  </header>

  <main>
    <HomeIcons />
  </main>
</template>
