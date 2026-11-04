<script setup>
import { ref } from "vue";

const userHeigh = ref(100);
const sellerHeigt = ref(100);
const orderHeigh = ref(100);
</script>

<template>
  <main class="font-inter px-50 py-10">
    <div class="border w-200 h-auto rounded-md flex justify-between">
      <!--For The Users-->
      <div class="p-5 flex flex-col items-center gap-2">
        <b>Total User</b>
        <div
          class="bg-navy w-10 rounded-md"
          :style="{ height: `${userHeigh}px` }"
        ></div>
      </div>
      <!--For The Sellers-->
      <div class="p-5 flex flex-col items-center gap-2">
        <b>Total Sellers</b>
        <div
          class="bg-navy w-10 rounded-md"
          :style="{ height: `${sellerHeigt}px` }"
        ></div>
      </div>
      <!--For The Orders-->
      <div class="p-5 flex flex-col items-center gap-2">
        <b>Total Orders</b>
        <div
          class="bg-navy w-10 rounded-md"
          :style="{ height: `${orderHeigh}px` }"
        ></div>
      </div>
    </div>
  </main>
</template>
