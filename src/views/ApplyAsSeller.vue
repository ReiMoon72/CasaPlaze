<script setup>
import { ref } from "vue";
import SellerIllustration from "../assets/img/Seller_Illustration.png";
import ReasonToSell from "../pages/ReasonToSell.vue";
import SellerForm from "../pages/SellerForm.vue";
</script>

<template>
  <header
    class="font-inter w-full h-80 bg-center bg-cover p-10"
    :style="{ backgroundImage: `url(${SellerIllustration})` }"
  >
    <div class="flex flex-col gap-[5px] animate-fade-up">
      <div>
        <b class="text-midOrange">BECOME AS SELLER</b>
      </div>
      <div class="flex flex-col gap-[5px]">
        <b class="text-5xl">
          Apply as a <br />
          <span class="text-midOrange">Seller</span>
        </b>
        <div class="w-25 h-[3px] bg-midOrange"></div>
        <p class="text-[13px]">
          Turn your products into opportunities. Join CasaPlaze <br />
          Marketplace and reach more customer, grow your business, <br />
          and be part of our trusted ccommunity.
        </p>
      </div>
    </div>
  </header>

  <main>
    <div>
      <div>
        <ReasonToSell />
      </div>
      <div>
        <SellerForm />
      </div>
    </div>
  </main>
</template>
