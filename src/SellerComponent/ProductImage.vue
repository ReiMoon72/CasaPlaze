<script setup>
import { Image } from "@lucide/vue";
import { ref } from "vue";

const photoPreview = ref(null);
const photoSelected = ref(null);
const noImageText = ref("No Image Has been inputed");

function photoHandler(event) {
  const file = event.target.files[0];

  if (file) {
    photoPreview.value = file;
    photoPreview.value = URL.createObjectURL(file);
    noImageText.value = "";
  } else {
    noImageText.value = "No Image Has been inputed";
  }
}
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
