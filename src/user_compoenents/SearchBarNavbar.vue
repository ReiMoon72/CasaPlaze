<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

const backHomeMenu = () => {
  router.push("/home-dashboard");
};
</script>

<template>
  <header class="font-inter p-2 bg-navy text-white">
    <div>
      <button class="cursor-pointer" @click="backHomeMenu">
        <- Back In Menu
      </button>
    </div>
  </header>
</template>
