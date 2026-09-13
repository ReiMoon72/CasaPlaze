<script setup>
import { ref } from "vue";
import FormImageBackground from "../assets/img/ApplyFormHeaderImage.png";
import FormBenefits from "../pages/FormBenefits.vue";
import ApplicationProcess from "../pages/ApplicationProcess.vue";
import FormApplication from "../pages/FormApplication.vue";
</script>

<template>
  <header
    class="font-inter bg-center bg-cover p-2"
    :style="{ backgroundImage: `url(${FormImageBackground})` }"
  >
    <div class="p-10">
      <div class="flex flex-col gap-[5px]">
        <b class="text-midOrange text-[15px]">APPLY AS SELLER</b>
        <div class="bg-midOrange w-10 h-[3px]"></div>
        <b class="text-5xl"
          >Join CasaPlaze <br />
          Marketplace Family <br />
          <span class="text-midOrange">as a Seller</span>
        </b>
        <div class="bg-midOrange w-10 h-[3px]"></div>
        <p class="text-[12px]">
          Turn your passion, products, and creativity <br />
          into real oppotunities. Partner with us and <br />
          reach more customers through CasaPlaze <br />
          Marketplace.
        </p>
      </div>
    </div>
  </header>

  <main>
    <div class="flex items-center justify-around md:flex-row flex-col flex-wrap">
      <div class=" flex md:flex-col flex-row flex-wrap">
        <FormBenefits />
        <ApplicationProcess />
      </div>
      <div>
        <FormApplication />
      </div>
    </div>
  </main>
</template>
