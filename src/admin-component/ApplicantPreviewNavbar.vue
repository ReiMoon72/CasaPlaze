<script setup>
import { useRouter } from "vue-router";

const router = useRouter();

const goBackMenu = () => {
  router.push({ name: "SellerApplicants" });
};
</script>

<template>
  <header class="font-inter p-5">
    <div>
      <button class="cursor-pointer" @click="goBackMenu">
        <- Back In Page 
      </button>
    </div>
  </header>
</template>
