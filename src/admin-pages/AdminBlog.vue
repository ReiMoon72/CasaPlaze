<script setup>
import { ref } from "vue";
import BlogAdminHeader from "../admin-component/BlogAdminHeader.vue";
import AdminBlogPosts from "../admin-component/AdminBlogPosts.vue";
import BlogPreviewPost from "./BlogPreviewPost.vue";
</script>

<template>
  <header>
    <BlogAdminHeader />
  </header>

  <main class="p-10">
    <div>
      <AdminBlogPosts />
    </div>
  </main>
</template>
