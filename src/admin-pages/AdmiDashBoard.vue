<script setup>
import { ref } from "vue";
import AdminUserCount from "../admin-component/AdminUserCount.vue";
import AdminGraph from "../admin-component/AdminGraph.vue";
</script>

<template>
  <main class="font-inter p-3">
    <div>
      <b class="text-3xl">Dashboard</b>
      <p class="text-[12px]">
        Welcome Back, Admin. Here The Total User and Seller
      </p>
    </div>
  </main>

  <main>
    <AdminUserCount />
  </main>

  <main>
    <AdminGraph />
  </main>
</template>
