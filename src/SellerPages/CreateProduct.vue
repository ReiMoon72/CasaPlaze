<script setup>
import { ref } from "vue";
import BackToHome from "../SellerComponent/BackToHome.vue";
import { PackageOpen } from "@lucide/vue";
</script>

<template>
  <nav>
    <BackToHome />
  </nav>

  <main class="font-inter p-5">
    <div class="flex items-center gap-4">
      <div>
        <PackageOpen class="bg-orange-200 p-3 rounded-xl" color="#fe7f2d" size="55" />
      </div>
      <div>
        <b class="text-3xl text-midOrange">Add New Product</b>
        <p class="text-[10px]">
          Fill the requiments to upload your products and start making money
        </p>
      </div>
    </div>
  </main>
</template>
