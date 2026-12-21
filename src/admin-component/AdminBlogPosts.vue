<script setup>
import { ref, onMounted } from "vue";
import AutomotiveProduct from "../assets/img/Automotive.jpg";
import { Trash, PencilLine } from "@lucide/vue";
import { blogSubmitAPI } from "../services/ApiUrl.js";

const progressBar = ref(0);
const blogs = ref([]);
const showProgressBar = ref(true);

onMounted(() => {
  const processInterval = setInterval(() => {
    if (progressBar.value < 100) {
      progressBar.value += 5;
    } else {
      clearInterval(processInterval);
    }
    if (progressBar.value == 100) {
      showProgressBar.value = false;
    }
  }, 200);
});

//Date Format into YYYY/MM/DD
const dateFormater = (date) => {
  return new Date(date).toISOString().split("T")[0];
};

//Fetching The Data from backend

onMounted(async () => {
  try {
    const { data } = await blogSubmitAPI.get("/blog-creation");
    blogs.value = data;
  } catch (error) {
    console.log("Error Happened", error);
  }
});
</script>

<template>
  <main
    class="font-inter p-2"
    v-show="showProgressBar"
    v-if="blogs.length === 0"
  >
    <div class="flex flex-col items-center justify-center p-4">
      <div
        class="w-full max-w-md bg-navy rounded-full h-4 overflow-hidden mb-3"
      >
        <div
          class="bg-midOrange h-full transition-all duration-200 ease-in-out"
          :style="{ width: `${progressBar}%` }"
        ></div>
      </div>
      <p>Loading {{ progressBar }}%</p>
    </div>
  </main>

  <table class="border border-collapse table-auto w-240">
    <thead>
      <tr class="border-b">
        <th class="text-left p-2">Blog Thumnail</th>
        <th class="text-left p-2">Title</th>
        <th class="text-left p-2">Date Release</th>
        <th class="text-left p-2">Status</th>
        <th class="text-left p-2">Actions</th>
      </tr>
    </thead>
    <tbody class="">
      <tr class="border-b" v-for="blog in blogs" :key="blog.blog_id">
        <td class="text-left p-2">
          <img
            class="w-20"
            :src="`/api/admin/blog-creation/${blog.blog_id}/imageBlog`"
            alt="blog.blog_id"
          />
        </td>
        <td class="text-left p-2">{{ blog.blog_header }}</td>
        <td class="text-left p-2">{{ dateFormater(blog.blog_date) }}</td>
        <td class="text-left p-2">Publish</td>
        <td class="text-left p-2 flex items-center gap-2">
          <button class="border p-1 rounded cursor-pointer">
            <PencilLine size="18" />
          </button>
          <button class="border p-1 rounded cursor-pointer">
            <Trash size="18" />
          </button>
        </td>
      </tr>
    </tbody>
  </table>
</template>
