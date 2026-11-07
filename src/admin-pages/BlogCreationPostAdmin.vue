<script setup>
import { ref } from "vue";
import BlogAdminCreation from "./BlogAdminCreation.vue";
import BlogPreviewPost from "./BlogPreviewPost.vue";
</script>

<template>
  <main class="p-2">
    <div class="flex justify-between items-center">
      <BlogAdminCreation />
      <BlogPreviewPost />
    </div>
  </main>
</template>
