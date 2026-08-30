<script setup>
import { ref } from "vue";
import DiscountImage from "../assets/svg/undraw_discount_igfl.svg";
import { Settings } from "@lucide/vue";
</script>

<template>
  <main class="font-inter p-2">
    <!--Div parent-->
    <div class=" flex justify-between items-center flex-col md:flex-row gap-y-2 flex-wrap">
      <div class="bg-darknavy text-white flex gap-2 p-2 w-fit rounded-md">
        <div class="bg-gray w-fit h-fit p-2 rounded-md">
          <Settings color="white" size="40" />
        </div>
        <!--Text-->
        <div>
          <p class="font-semibold text-2xl">
            Best item <br />
            <span class="text-midOrange">Everyday</span>
          </p>
          <p class="text-[12px]">
            We offer best <br />
            products and prices <br />
            on thousand of items
          </p>
        </div>
        <img class="w-40" :src="DiscountImage" alt="Discount Image" />
      </div>
      <!--Second Offer-->
      <div class="bg-darknavy text-white flex gap-2 p-2 w-fit rounded-md">
        <div class="bg-gray w-fit h-fit p-2 rounded-md">
          <Settings color="white" size="40" />
        </div>
        <!--Text-->
        <div>
          <p class="font-semibold text-2xl">
            Best item <br />
            <span class="text-midOrange">Everyday</span>
          </p>
          <p class="text-[12px]">
            We offer best <br />
            products and prices <br />
            on thousand of items
          </p>
        </div>
        <img class="w-40" :src="DiscountImage" alt="Discount Image" />
      </div>
      <!--Third Offer-->
      <div class="bg-darknavy text-white flex gap-2 p-2 w-fit rounded-md">
        <div class="bg-gray w-fit h-fit p-2 rounded-md">
          <Settings color="white" size="40" />
        </div>
        <!--Text-->
        <div>
          <p class="font-semibold text-2xl">
            Best item <br />
            <span class="text-midOrange">Everyday</span>
          </p>
          <p class="text-[12px]">
            We offer best <br />
            products and prices <br />
            on thousand of items
          </p>
        </div>
        <img class="w-40" :src="DiscountImage" alt="Discount Image" />
      </div>
    </div>
  </main>
</template>
