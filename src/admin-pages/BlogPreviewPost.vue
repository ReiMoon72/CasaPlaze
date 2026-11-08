<script setup>
import { ref } from "vue";
import { inputText } from "../store/BlogPreview";
import { blogImageHolder } from "../store/BlogImage.js";
import { useRouter } from "vue-router";

const textFromBlog = inputText();
const imagePreviewBlog = blogImageHolder();
const router = useRouter();

const goBackInBlog = () => {
  router.push({ name: "CreateBlogPost" });
};
</script>

<template>
  <main class="font-inter p-2">
    <div class="flex flex-col gap-5">
      <div>
        <img
          class="border w-60 rounded-xl"
          :src="imagePreviewBlog.imageURL"
          alt="ImagePreview"
        />
      </div>
      <div class="w-50 whitespace-normal">
        <b class="text-3xl whitespace-normal w-50">{{
          textFromBlog.blogHeader
        }}</b>
      </div>
      <div class="flex flex-col gap-2">
        <p class="text-[15px] text-left whitespace-normal w-100">
          {{ textFromBlog.textAreaOne }}
        </p>
        <p class="text-[15px] text-left whitespace-normal w-100">
          {{ textFromBlog.textAreaTwo }}
        </p>
      </div>
      <div>
        <button
          class="bg-midOrange p-1.5 w-35 cursor-pointer text-white rounded"
          @click="goBackInBlog"
        >
          <- Back
        </button>
      </div>
    </div>
  </main>
</template>
