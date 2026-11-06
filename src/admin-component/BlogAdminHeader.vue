<script setup>
import { Plus } from "@lucide/vue";
import { ref } from "vue";
</script>
<template>
  <header class="font-inter p-2">
    <div class="flex items-center justify-between p-5">
      <div>
        <b class="text-3xl">Blog Management</b>
        <p class="text-[12px]">Create, Edit, and publish blog posts.</p>
      </div>
      <div>
        <button class="bg-midOrange p-1.5 w-42 rounded text-white flex cursor-pointer">
          <Plus /> Create New Blog
        </button>
      </div>
    </div>
  </header>
</template>
