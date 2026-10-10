<script setup>
import { ref } from "vue";
import SellerPlaceholder from "../assets/img/clotchesProduct.jpg";
import { Ellipsis } from "@lucide/vue";
</script>

<template>
  <main>
    <div>
      <!--Search Bar-->
      <form class="flex justify-between items-center p-2">
        <div class="flex gap-2 items-center">
          <input
            class="border rounded-full p-1.5 w-80"
            type="text"
            placeholder="Search Products..."
          />
          <button
            class="bg-midOrange text-white p-1.5 w-30 rounded-full cursor-pointer font-semibold"
          >
            Search
          </button>
        </div>
        <div class="flex items-center gap-3">
          <p class="font-semibold">Sort by:</p>
          <select class="border rounded-md p-1.5 w-40 cursor-pointer">
            <option value="">Newest</option>
            <option value="">Out Of Stock</option>
          </select>
        </div>
      </form>
    </div>
  </main>
  <hr />

  <!--Product Cards-->
  <main class="font-inter p-5">
    <div class="grid grid-cols-4 gap-5 place-items-center">
      <div class="bg-gray w-fit rounded-xl text-white flex flex-col gap-1">
        <img
          class="w-70 p-2 rounded-xl"
          :src="SellerPlaceholder"
          alt="ProductImage"
        />
        <div class="p-2">
          <b class="text-[18px]">Name</b>
          <p class="text-[11px]">Category</p>
          <b>Price</b>
          <p class="text-[12px]">Stock</p>
        </div>
        <div class="p-2 flex items-center justify-around">
          <button class="border w-40 p-1.5 rounded-md cursor-pointer">Edit</button>
          <button class="border p-1.5 rounded-md"><Ellipsis /></button>
        </div>
      </div>
    </div>
  </main>
</template>
