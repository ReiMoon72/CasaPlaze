<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();
const sellerCreation = () => {
  router.push({ name: "SellerFormCreation" });
};
</script>

<template>
  <main class="font-inter p-5">
    <div class="bg-navy p-2 text-white rounded flex flex-col gap-2">
      <div class="flex flex-col gap-1 p-2">
        <b class="text-3xl">Create Sellers Account</b>
        <p class="text-[13px]">
          Create Sellers Account, to make more profits, and create more
          products.
        </p>
      </div>
      <div class="ml-auto px-3">
        <button
          class="bg-midOrange p-1.5 w-40 rounded-md cursor-pointer"
          @click="sellerCreation"
        >
          Create Seller
        </button>
      </div>
    </div>
  </main>
</template>
