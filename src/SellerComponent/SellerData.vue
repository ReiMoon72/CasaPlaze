<script setup>
import { Handbag, NotepadText, Truck, Star } from "@lucide/vue";
import { ref } from "vue";
</script>

<template>
  <main class="font-inter">
    <div class="p-5 flex justify-between items-center">
      <!--For the Total Products-->
      <div
        class="flex flex-col rounded-md shadow-2xl gap-3 w-50 p-2 bg-gray-100"
      >
        <div class="flex items-center justify-between gap-2">
          <Handbag
            class="bg-midOrange text-white p-1 rounded-xl"
            size="40"
            :stroke-width="1"
          />
          <button
            class="bg-gray text-white p-0.5 w-7 rounded-full cursor-pointer"
          >
            ->
          </button>
        </div>
        <!--Text-->
        <div>
          <b class="text-2xl">12</b>
          <p class="text-[12px]">Total Product</p>
        </div>
      </div>
      <!--For Pending Order-->
      <div
        class="flex flex-col rounded-md shadow-2xl gap-3 w-50 p-2 bg-gray-100"
      >
        <div class="flex items-center justify-between gap-2">
          <NotepadText
            class="bg-midOrange text-white p-1 rounded-xl"
            size="40"
            :stroke-width="1"
          />
          <button
            class="bg-gray text-white p-0.5 w-7 rounded-full cursor-pointer"
          >
            ->
          </button>
        </div>
        <!--Text-->
        <div>
          <b class="text-2xl">4</b>
          <p class="text-[12px]">Pending Orders</p>
        </div>
      </div>
      <!--For Shipped Orders-->
      <div
        class="flex flex-col rounded-md shadow-2xl gap-3 w-50 p-2 bg-gray-100"
      >
        <div class="flex items-center justify-between gap-2">
          <Truck
            class="bg-midOrange text-white p-1 rounded-xl"
            size="40"
            :stroke-width="1"
          />
          <button
            class="bg-gray text-white p-0.5 w-7 rounded-full cursor-pointer"
          >
            ->
          </button>
        </div>
        <!--Text-->
        <div>
          <b class="text-2xl">6</b>
          <p class="text-[12px]">Shipped Orders</p>
        </div>
      </div>
      <!--Seller Review-->
      <div
        class="flex flex-col rounded-md shadow-2xl gap-3 w-50 p-2 bg-gray-100"
      >
        <div class="flex items-center justify-between gap-2">
          <Star
            class="bg-midOrange text-white p-1 rounded-xl"
            size="40"
            :stroke-width="1"
          />
          <button
            class="bg-gray text-white p-0.5 w-7 rounded-full cursor-pointer"
          >
            ->
          </button>
        </div>
        <!--Text-->
        <div>
          <b class="text-2xl">6</b>
          <p class="text-[12px]">Total Review</p>
        </div>
      </div>
    </div>
  </main>
</template>
