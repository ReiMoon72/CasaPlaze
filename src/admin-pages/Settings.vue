<script setup>
import { ref } from "vue";
import LogoutFunction from "../admin-component/LogoutFunction.vue";
</script>

<template>
  <header class="font-inter p-2">
    <div>
      <b class="text-3xl">Settings</b>
      <p class="text-[12px]">Change Somehing important</p>
    </div>
  </header>

  <main>
    <LogoutFunction />
  </main>
</template>
