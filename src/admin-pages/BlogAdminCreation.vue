<script setup>
import { ref } from "vue";
import imagePlaceHolder from "../assets/img/Automotive.jpg";
import { inputText } from "../store/BlogPreview";

const blogTextInput = inputText();

</script>

<template>
  <form class="font-inter p-2" @click.prevent>
    <div class="flex flex-col gap-3">
      <div>
        <img class="border w-60 rounded-xl" :src="imagePlaceHolder" alt="" />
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
        <textarea
          class="border w-100 h-30 p-1 rounded-md field-sizing-content"
          v-model="blogTextInput.textAreaTwo"
          placeholder="Enter The Context Of The Blog"
        ></textarea>
      </div>
    </div>
  </form>
</template>
