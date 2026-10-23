<script setup>
import { ref } from "vue";
import BackToHome from "../SellerComponent/BackToHome.vue";
import { PackageOpen } from "@lucide/vue";
import CreateProductForm from "../SellerComponent/CreateProductForm.vue";
import CreateProductNavigation from "../SellerComponent/CreateProductNavigation.vue";
import ProductImage from "../SellerComponent/ProductImage.vue";
</script>

<template>
  <nav>
    <BackToHome />
  </nav>

  <main class="font-inter p-5">
    <div class="flex items-center gap-4">
      <div>
        <PackageOpen
          class="bg-orange-200 p-3 rounded-xl"
          color="#fe7f2d"
          size="55"
        />
      </div>
      <div>
        <b class="text-3xl text-midOrange">Add New Product</b>
        <p class="text-[10px]">
          Fill the requiments to upload your products and start making money
        </p>
      </div>
    </div>
  </main>

  <!--Form File and Other's will be input here-->
  <main class="p-2">
    <CreateProductNavigation />
    <div class="flex justify-between">
      <RouterView />
      <ProductImage />
    </div>
  </main>
</template>
