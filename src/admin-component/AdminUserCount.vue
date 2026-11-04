<script setup>
import { User } from "@lucide/vue";
import { ref } from "vue";

/*
So here it will load the total orders, user count (Only user count), and also 
the seller total count. Also a graph of how many user are current.
*/
</script>

<template>
  <main class="font-inter p-2">
    <div class="flex justify-around items-center p-5">
      <!--All Time Orders-->
      <div class="bg-gray w-50 p-2 text-white rounded-md">
        <b>All Time Orders</b>
        <div class="p-2 flex items-center justify-around">
          <User class="bg-gray-500 p-1.5 rounded-full" size="45" />
          <b class="text-[18px]">Total: 50</b>
        </div>
      </div>
      <!--All Time Users-->
      <div class="bg-gray w-50 p-2 text-white rounded-md">
        <b>All Time Users</b>
        <div class="p-2 flex items-center justify-around">
          <User class="bg-gray-500 p-1.5 rounded-full" size="45" />
          <b class="text-[18px]">Total: 50</b>
        </div>
      </div>
      <!--All Time Sellers-->
      <div class="bg-gray w-50 p-2 text-white rounded-md">
        <b>All Time Sellers</b>
        <div class="p-2 flex items-center justify-around">
          <User class="bg-gray-500 p-1.5 rounded-full" size="45" />
          <b class="text-[18px]">Total: 50</b>
        </div>
      </div>
    </div>
  </main>
</template>
