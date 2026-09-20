<script setup>
import {
  Headphones,
  Armchair,
  Shirt,
  Volleyball,
  Panda,
  Car,
  Ellipsis 
} from "@lucide/vue";
import { ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

const categoriesButton = () => {
  router.push('/categories')
}

const categoriesShopButton = () => {
  router.push('/categories')
}
</script>

<template>
  <main class="font-inter p-1">
    <div>
      <!--Navigations-->
      <div class="flex justify-between items-center px-2 py-1">
        <b class="text-[17px]">Shop Categories</b>
        <button class="cursor-pointer hover:text-gray duration-300" @click="categoriesShopButton">View all categories →</button>
      </div>
      <!--Categories-->
      <div
        class="font-inter grid grid-cols-[repeat(auto-fit,minmax(170px,1fr))] gap-y-2 gap-x-[25px] place-items-center"
      >
        <!--Electronics-->
        <div
          class="border-[1px] rounded-md w-30 p-1 border-whiteGray flex flex-col items-center justify-center"
        >
          <Headphones size="58" />
          <p class="text-[15px] font-semibold">Electronics</p>
        </div>
        <!--Appliances-->
        <div
          class="border-[1px] rounded-md w-30 p-1 border-whiteGray flex flex-col items-center justify-center"
        >
          <Armchair size="58" />
          <p class="text-[15px] font-semibold">Appliances</p>
        </div>
        <!--Clothes-->
        <div
          class="border-[1px] rounded-md w-30 p-1 border-whiteGray flex flex-col items-center justify-center"
        >
          <Shirt size="58" />
          <p class="text-[15px] font-semibold">Clothes</p>
        </div>
        <!--Sport-->
        <div
          class="border-[1px] rounded-md w-30 p-1 border-whiteGray flex flex-col items-center justify-center"
        >
          <Volleyball size="58" />
          <p class="text-[15px] font-semibold">Sports</p>
        </div>
        <!--Toys-->
        <div
          class="border-[1px] rounded-md w-30 p-1 border-whiteGray flex flex-col items-center justify-center"
        >
          <Panda size="58" />
          <p class="text-[15px] font-semibold">Toys & Games</p>
        </div>
        <!--Sport-->
        <div
          class="border-[1px] rounded-md w-30 p-1 border-whiteGray flex flex-col items-center justify-center"
        >
          <Car size="58" />
          <p class="text-[15px] font-semibold">Automotive</p>
        </div>
        <!--More-->
        <div
          class="border-[1px] rounded-md w-30 p-1 border-whiteGray flex flex-col items-center justify-center cursor-pointer"
          @click="categoriesButton"
        >
          <Ellipsis size="58" />
          <p class="text-[15px] font-semibold">More</p>
        </div>
      </div>
    </div>
  </main>
</template>
