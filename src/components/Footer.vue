<script setup>
import { ref } from "vue";
import FooterLogo from "../assets/img/Footer_Logo.png";
import { House, ShieldCheck, Truck, Award, Headset } from "@lucide/vue";
</script>

<template>
  <footer class="bg-darkGray text-white font-inter p-2">
    <div class="flex justify-between items-center p-2 md:flex-row flex-col">
      <div class=" flex flex-col items-center p-1">
        <img class="w-50" :src="FooterLogo" alt="" />
        <p class="text-[13px] md:text-justify text-justify">
          Your Casa Laguerta shopping website <br />
          with quality product, price, and better shopping <br />
          experience every day you shopping.
        </p>
      </div>
      <div class=" flex md:gap-124 items-start gap-30 md:py-1 py-8">
        <!--Links-->
        <div class="flex flex-col items-start gap-[15px]">
          <b>Links</b>
          <button>Home</button>
          <button>Categories</button>
          <button>Apply Seller</button>
          <button>Contact</button>
        </div>
        <!--Company-->
        <div class="flex flex-col items-start gap-[8px]">
          <b>Company</b>
          <button>Careers</button>
          <button>Our Blog</button>
          <button>Press</button>
          <button>Contact Us</button>
          <button>About Us</button>
        </div>
      </div>  
    </div>
    <hr class="w-full p-1" />
    <div
      class="font-inter flex justify-between md:items-center md:flex-row flex-col items-start p-2 flex-wrap"
    >
      <div class="flex items-center gap-[10px]">
        <House class="bg-gray p-1.5 rounded-full" size="33" />
        <p class="text-[13px] text-[clamp(1rem, 4vw, 2.5rem)]">
          @ 2026 CasaPlaze Marketplace. All right reseved.
        </p>
      </div>
      <div
        class="flex gap-[30px] md:items-center md:flex-row items-start flex-col p-2"
      >
        <div class="flex items-center gap-[5px]">
          <ShieldCheck size="28" color="#fe7f2d" />
          <p class="text-[13px]">
            100% Secure <br />
            Payments
          </p>
        </div>
        <div class="flex items-center gap-[5px]">
          <Truck size="28" color="#fe7f2d" />
          <p class="text-[13px]">
            Fast & Reliable <br />
            Delivery
          </p>
        </div>
        <div class="flex items-center gap-[5px]">
          <Award size="28" color="#fe7f2d" />
          <p class="text-[13px]">
            7-Days Easy <br />
            Return
          </p>
        </div>
        <div class="flex items-center gap-[5px]">
          <Headset size="28" color="#fe7f2d" />
          <p class="text-[13px]">
            Best Customer <br />
            Support
          </p>
        </div>
      </div>
    </div>
  </footer>
</template>
