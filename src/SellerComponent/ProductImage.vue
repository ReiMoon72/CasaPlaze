<script setup>
import { Image } from "@lucide/vue";
import { ref, onBeforeUnmount } from "vue";
import { productImageCreating } from "../store/ImageCreating.js";

//For Pinia
const imageCreate = productImageCreating();

const photoPreview = ref(null);
const noImageText = ref("No Image Has been inputted");

const IMAGE_MB_COUNT = 10 * 1024 * 1024;

function photoHandler(event) {
  const file = event.target.files[0];

  if (!file) {
    return;
  }

  if (file.size > IMAGE_MB_COUNT) {
    alert("The file is too large. The maximum size is 5MB.");
    event.target.value = "";
    return;
  }

  imageCreate.imageSet(file);

  if (photoPreview.value) {
    URL.revokeObjectURL(photoPreview.value);
  }

  photoPreview.value = URL.createObjectURL(file);
  noImageText.value = "";
}

onBeforeUnmount(() => {
  if (photoPreview.value) {
    URL.revokeObjectURL(photoPreview.value);
  }
});
</script>

<template>
  <main class="font-inter p-6 shadow-2xl rounded-md w-fit">
    <div>
      <!--Header-->
      <div class="flex items-center gap-2">
        <Image size="36" />
        <div>
          <b class="text-[20px]">Product Preview</b>
          <p class="text-[12px]">
            This will how your product looks like when you pushlish it
          </p>
        </div>
      </div>
      <!--Photo Display-->
      <div class="flex flex-col gap-2">
        <div>
          <input
            class="border-2 p-2 rounded-md cursor-pointer"
            type="file"
            accept="image/*"
            id="photo"
            @change="photoHandler"
          />
        </div>
        <div v-if="photoPreview">
          <img width="200" :src="photoPreview" alt="Product Photo" />
        </div>
        <div v-if="!photoPreview">
          <p>{{ noImageText }}</p>
        </div>
        <!--Tags and other more-->
        <p>Product Title Here</p>
        <p class="text-[12px] text-gray-400">Product Tag</p>
        <p class="text-midOrange font-semibold">Product Price</p>
        <p class="text-[12px]">Product Stock</p>
      </div>
    </div>
  </main>
</template>
