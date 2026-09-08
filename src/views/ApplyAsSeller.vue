<script setup>
import { ref } from "vue";
import SellerIllustration from "../assets/img/Seller_Illustration.png";
import ReasonToSell from "../pages/ReasonToSell.vue";
import SellerForm from "../pages/SellerForm.vue";
import HowItWorks from "../pages/HowItWorks.vue";
import BenefitsSeller from "../pages/BenefitsSeller.vue";
import { useRouter } from "vue-router";

const router = useRouter();

const applyAsSellerButton = () => {
  router.push('/apply-form')
}
</script>

<template>
  <header
    class="font-inter w-full md:h-80 bg-center bg-cover p-10"
    :style="{ backgroundImage: `url(${SellerIllustration})` }"
  >
    <div class="flex flex-col gap-[5px] animate-fade-up">
      <div>
        <b class="text-midOrange">BECOME AS SELLER</b>
        <div class="w-25 h-[3px] bg-midOrange"></div>
      </div>
      <div class="flex flex-col gap-[5px]">
        <b class="text-5xl">
          Turn Your Products<br />
          <span class="text-midOrange">Into Opportunities</span>
        </b>
        <p class="text-[13px]">
          Turn your products into opportunities. Join CasaPlaze <br />
          Marketplace and reach more customer, grow your business, <br />
          and be part of our trusted ccommunity.
        </p>
      </div>
      <!--Button-->
      <div
        class="bg-midOrange w-40 text-center rounded-full text-white p-2 hover:bg-orange-600 cursor-pointer duration-300"
      >
        <button class="cursor-pointer" @click="applyAsSellerButton">Apply as Seller -></button>
      </div>
    </div>
  </header>

  <main>
    <div>
      <div>
        <ReasonToSell />
      </div>
      <div>
        <HowItWorks />
      </div>
      <div>
        <BenefitsSeller />
      </div>
    </div>
  </main>
</template>
