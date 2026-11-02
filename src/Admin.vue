<script setup>
import { ref } from "vue";
import { useRoute } from "vue-router";
import AdminNavbar from "./admin-component/AdminNavbar.vue";

const route = useRoute();
</script>

<template>
  <div class="flex">
    <AdminNavbar />
    <main class="flex-1 overflow-auto">
      <RouterView />
    </main>
  </div>
</template>
