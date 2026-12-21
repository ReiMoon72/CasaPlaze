<script setup>
import { ref, onMounted } from "vue";
import Appliances from "../assets/img/HomeAppliances.jpg";
import { useRouter } from "vue-router";
import { fethcBlog } from "../store/BLogUserFetch.js";

const router = useRouter();
const blogFetching = fethcBlog();

const goBlogPage = () => {
  router.push("/blog-page");
};

onMounted(() => {
  blogFetching.fetchBlogsItems();
});

//Date Format into YYYY/MM/DD
const dateFormater = (date) => {
  return new Date(date).toISOString().split("T")[0];
};
</script>

<template>
  <main class="font-inter">
    <div class="flex flex-col gap-5 p-10">
      <!--Texts Headers-->
      <div>
        <b class="text-3xl">Latest Updates</b>
        <p class="text-[12px]">
          Check latest updates, tips, and insight to help <br />
          you make most of Casa Plaze Marketplace
        </p>
      </div>
      <!--Cards-->
      <hr class="w-full" />
      <div
        class="grid md:grid-cols-3 grid-cols-1 place-items-center gap-y-8 gap-x-19 text-white"
      >
        <div
          class="bg-navy flex flex-col gap-2 rounded-md"
          v-for="blog in blogFetching.blogs"
          :key="blog.blog_id"
        >
          <img class="w-70 rounded-t-md" :src="Appliances" alt="" />
          <div class="p-2 flex flex-col gap-2">
            <div class="flex flex-col gap-2">
              <b>{{ blog.blog_header }}</b>
              <p class="text-[12px]">Text short example</p>
            </div>
            <div class="flex items-center justify-between">
              <p class="text-[12px]">{{ dateFormater(blog.blog_date) }}</p>
              <button
                class="text-[12px] font-bold cursor-pointer"
                @click="goBlogPage"
              >
                Read More ->
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </main>
</template>
