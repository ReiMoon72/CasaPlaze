<script setup>
import { ref } from "vue";
import { inputText } from "../store/BlogPreview";
import { blogImageHolder } from "../store/BlogImage.js";
import { useRouter } from "vue-router";

const router = useRouter();
const blogTextInput = inputText();
const imagePiniaProvide = blogImageHolder();

const IMAGE_SIZE_COUNTS = 5 * 1024 * 1024;

function imageHandler(e) {
  const fileImage = e.target.files[0];
  if (!fileImage) return;

  if (!fileImage.type.startsWith("image/")) {
    alert("Please, Select A Image");
    e.target.value = "";
    return;
  }

  if (fileImage.size > IMAGE_SIZE_COUNTS) {
    alert("Image Size is too big");
    e.target.value = "";
    return;
  }
  imagePiniaProvide.imageSetter(fileImage);
}

function goPreviewBlog() {
  router.push({ name: "BlogPreview" });
};
</script>

<template>
  <form class="font-inter p-2" @submit.prevent="goPreviewBlog">
    <div class="flex flex-col gap-3 items-center justify-center">
      <div>
        <input
          class="border-2 p-2 rounded-md cursor-pointer"
          type="file"
          accept="image/*"
          id="photo"
          @change="imageHandler"
        />
      </div>
      <div class="flex flex-col">
        <b>Blog Header</b>
        <input
          v-model="blogTextInput.blogHeader"
          class="border p-2 rounded-md w-70"
          type="text"
          placeholder="Enter Title Of The Blog"
        />
      </div>
      <div>
        <textarea
          class="border w-100 h-30 p-1 rounded-md field-sizing-content"
          v-model="blogTextInput.textAreaOne"
          placeholder="Enter The Context Of The Blog"
        ></textarea>
      </div>
      <div>
        <select class="border p-1.5 w-40 text-center rounded">
          <option>Status</option>
          <option value="">Publish</option>
          <option value="">Pending</option>
        </select>
      </div>
      <div>
        <textarea
          class="border w-100 h-30 p-1 rounded-md field-sizing-content"
          v-model="blogTextInput.textAreaTwo"
          placeholder="Enter The Context Of The Blog"
        ></textarea>
      </div>
      <div>
        <button
          class="bg-navy p-1.5 w-35 rounded cursor-pointer text-white"
          type="submit"
        >
          Preview ->
        </button>
      </div>
    </div>
  </form>
</template>
