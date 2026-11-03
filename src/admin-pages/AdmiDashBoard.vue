<script setup>
import { ref } from "vue";
import AdminUserCount from "../admin-component/AdminUserCount.vue";
</script>

<template>
  <main class="font-inter p-3">
    <div>
      <b class="text-3xl">DashBoard</b>
      <p class="text-[12px]">
        Welcome Back, Admin. Here The Total User and Seller
      </p>
    </div>
  </main>

  <main>
    <AdminUserCount />
  </main>
</template>
