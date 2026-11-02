<script setup>
import { ref } from "vue";
import { useRoute } from "vue-router";
import AdminNavbar from "./admin-component/AdminNavbar.vue";

const route = useRoute();
</script>

<template>
  <AdminNavbar />
  <RouterView />
</template>
