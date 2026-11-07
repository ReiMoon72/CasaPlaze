<script setup>
import { ref } from "vue";
import imagePlaceHolder from "../assets/img/Automotive.jpg";
import { inputText } from "../store/BlogPreview";

const textFromBlog = inputText();
</script>

<template>
  <main class="font-inter p-2">
    <div class="flex flex-col gap-5">
      <div>
        <img class="border w-60 rounded-xl" :src="imagePlaceHolder" alt="" />
      </div>
      <div>
        <b class="text-3xl whitespace-normal w-50">{{ textFromBlog.blogHeader }}</b>
      </div>
      <div class="flex flex-col gap-2">
        <p class="text-[15px] text-left whitespace-normal w-100">
          {{ textFromBlog.textAreaOne }}
        </p>
        <p class="text-[15px] text-left whitespace-normal w-100">
          {{ textFromBlog.textAreaTwo }}
        </p>
      </div>
    </div>
  </main>
</template>
