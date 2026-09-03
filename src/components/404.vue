<script setup>
import { useRouter } from "vue-router";

const router = useRouter();

const goBackHome = () => {
    router.push('/')
};
</script>

<template>
  <main class="font-inter p-2">
    <div class="flex flex-col items-center justify-center">
      <b class="text-5xl">404</b>
      <p>NOT FOUND</p>
      <p>This route is not in the website, go back in track</p>
      <button class=" bg-midOrange text-white p-1 rounded-md cursor-pointer" @click="goBackHome">Home</button>
    </div>
  </main>
</template>
