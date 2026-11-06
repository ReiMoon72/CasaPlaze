<script setup>
import { useRouter } from "vue-router";

const router = useRouter();

const backInMenuSeller = () => {
  router.push({ name: "SellerPage" });
};
</script>

<template>
  <header class="font-inter p-4">
    <div>
      <button class="font-semibold cursor-pointer" @click="backInMenuSeller">
        <- Back In Seller Page
      </button>
    </div>
  </header>
</template>
