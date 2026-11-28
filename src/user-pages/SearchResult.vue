<script setup>
import { ref } from "vue";
import SearchBarResults from "../user_compoenents/SearchBarResults.vue";
import SearchBarNavbar from "../user_compoenents/SearchBarNavbar.vue";
</script>

<template>
  <header>
    <SearchBarNavbar />
  </header>
  <main>
    <SearchBarResults />
  </main>
</template>
