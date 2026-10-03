<script setup>
import { ref } from "vue";
import Appliances from "../assets/img/HomeAppliances.jpg";
import { CirclePlus } from "@lucide/vue";

const filterSelection = ref("");
</script>

<template>
  <main class="font-inter p-2">
    <div class="flex flex-col">
      <!--Filter Button-->
      <div class="p-5 flex lg:gap-100 items-center md:flex-row gap-2 flex-col">
        <div>
          <select
            class="border w-fit rounded-full p-2 bg-navy text-white"
            v-model="filterSelection"
          >
            <option value="" disabled>Filter By:</option>
            <option value="">All Products</option>
            <option value="">Clothes</option>
            <option value="">Home Appliances</option>
            <option value="">Automotive</option>
            <option value="">Pet Supplies</option>
            <option value="">Toys & Hobbies</option>
            <option value="">Accessories</option>
            <option value="">Foods and Fruits</option>
            <option value="">Sport & Item</option>
            <option value="">Sport & Item</option>
          </select>
        </div>
        <!--Text-Area-->
        <div class="flex items-center justify-center">
          <b class="text-2xl">Discounted Products!!</b>
        </div>
      </div>
      <!--Product Cards-->
      <div
        class="grid md:grid-cols-3 grid-cols-1 place-items-center gap-y-8 gap-x-19 text-white"
      >
        <div class="bg-midOrange w-70 rounded-md">
          <div class="rounded-md">
            <img class="w-70 rounded-xl p-2" :src="Appliances" alt="" />
          </div>
          <!--Text-->
          <div class="flex flex-col gap-[3px] p-2">
            <p class="text-[12px]">Category Area</p>
            <b class="text-[19px]">Product Name</b>
            <p class="text-[12px]">Product Price</p>
            <p class="text-[12px]">Review</p>
            <button class="bg-navy w-fit rounded-full p-1 cursor-pointer">
              <CirclePlus color="white" />
            </button>
          </div>
        </div>
      </div>
    </div>
  </main>
</template>
