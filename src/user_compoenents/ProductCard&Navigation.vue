<script setup>
import { ref } from "vue";
import Clothes from "../assets/img/clotchesProduct.jpg"
import { CirclePlus } from "@lucide/vue";
CirclePlus
</script>

<template>
  <main class="font-inter p-2">
    <div class="flex justify-between ">
      <!--Navigation Part-->
      <div class="bg-gray w-60 text-white rounded-md h-fit">
        <div class="flex flex-col items-start gap-[10px] p-2">
          <div>
            <b class="text-[20px]">Product Categories</b>
          </div>
          <button>All Categories</button>
          <button>Clothes & Fashion</button>
          <button>Home Appliances</button>
          <button>Automotive</button>
          <button>Pet Supplies</button>
          <button>Toys & Hobbies</button>
          <button>Accessories</button>
          <button>Foods & Fruits</button>
          <button>Sports & Items</button>
          <button>Books & School Supplies</button>
        </div>
      </div>
      <!--Product Cards-->
      <div class="grid grid-cols-3 gap-y-8 gap-x-19">
        <!--First Product Card-->
        <div class="bg-amber-200 w-70 rounded-md">
          <div class="rounded-md">
            <img class="w-70 rounded-xl p-2" :src="Clothes" alt="" />
          </div>
          <!--Text-->
          <div class="flex flex-col gap-[5px] p-2">
            <b class="text-[19px]">Clothes Products</b>
            <p>Avaible Product</p>
            <button class="bg-gray w-fit rounded-full p-1 cursor-pointer"><CirclePlus color="white" /></button>
          </div>
        </div>
        <!--First Product Card-->
        <div class="bg-amber-200 w-70 rounded-md">
          <div class="rounded-md">
            <img class="w-70 rounded-xl p-2" :src="Clothes" alt="" />
          </div>
          <!--Text-->
          <div class="flex flex-col gap-[5px] p-2">
            <b class="text-[19px]">Clothes Products</b>
            <p>Avaible Product</p>
            <button class="bg-gray w-fit rounded-full p-1 cursor-pointer"><CirclePlus color="white" /></button>
          </div>
        </div>
        <!--First Product Card-->
        <div class="bg-amber-200 w-70 rounded-md">
          <div class="rounded-md">
            <img class="w-70 rounded-xl p-2" :src="Clothes" alt="" />
          </div>
          <!--Text-->
          <div class="flex flex-col gap-[5px] p-2">
            <b class="text-[19px]">Clothes Products</b>
            <p>Avaible Product</p>
            <button class="bg-gray w-fit rounded-full p-1 cursor-pointer"><CirclePlus color="white" /></button>
          </div>
        </div>
        <!--First Product Card-->
        <div class="bg-amber-200 w-70 rounded-md">
          <div class="rounded-md">
            <img class="w-70 rounded-xl p-2" :src="Clothes" alt="" />
          </div>
          <!--Text-->
          <div class="flex flex-col gap-[5px] p-2">
            <b class="text-[19px]">Clothes Products</b>
            <p>Avaible Product</p>
            <button class="bg-gray w-fit rounded-full p-1 cursor-pointer"><CirclePlus color="white" /></button>
          </div>
        </div>
        <!--First Product Card-->
        <div class="bg-amber-200 w-70 rounded-md">
          <div class="rounded-md">
            <img class="w-70 rounded-xl p-2" :src="Clothes" alt="" />
          </div>
          <!--Text-->
          <div class="flex flex-col gap-[5px] p-2">
            <b class="text-[19px]">Clothes Products</b>
            <p>Avaible Product</p>
            <button class="bg-gray w-fit rounded-full p-1 cursor-pointer"><CirclePlus color="white" /></button>
          </div>
        </div>
        <!--First Product Card-->
        <div class="bg-amber-200 w-70 rounded-md">
          <div class="rounded-md">
            <img class="w-70 rounded-xl p-2" :src="Clothes" alt="" />
          </div>
          <!--Text-->
          <div class="flex flex-col gap-[5px] p-2">
            <b class="text-[19px]">Clothes Products</b>
            <p>Avaible Product</p>
            <button class="bg-gray w-fit rounded-full p-1 cursor-pointer"><CirclePlus color="white" /></button>
          </div>
        </div>
      </div>
    </div>
  </main>
</template>
