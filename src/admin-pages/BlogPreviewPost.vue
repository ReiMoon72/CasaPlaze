<script setup>
import { ref } from "vue";
import { inputText } from "../store/BlogPreview";
import { blogImageHolder } from "../store/BlogImage.js";
import { useRouter } from "vue-router";
import { blogSubmitAPI } from "../services/ApiUrl.js";

const textFromBlog = inputText();
const imagePreviewBlog = blogImageHolder();
const router = useRouter();

async function publishBlog() {
  try {
    await blogSubmitAPI.post("/blog-preview", {
      blogHeader: textFromBlog.blogHeader,
      textAreaOne: textFromBlog.textAreaOne,
      textAreaTwo: textFromBlog.textAreaTwo,
      imageBlog: imagePreviewBlog.imageURL,
    });

    textFromBlog.clearText();
    imagePreviewBlog.clearImage();
    router.push({ name: "BlogAdminCreation" });
  } catch (error) {
    console.error(error);
  }
}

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
      <div class="flex gap-5">
        <button
          class="bg-midOrange p-1.5 w-35 cursor-pointer text-white rounded"
          @click="goBackInBlog"
        >
          <- Back
        </button>
        <button
          class="bg-navy p-1.5 w-35 cursor-pointer text-white rounded"
          @click="publishBlog"
        >
          Publish Blog ->
        </button>
      </div>
    </div>
  </main>
</template>
