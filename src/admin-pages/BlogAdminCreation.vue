<script setup>
import { ref } from "vue";
import imagePlaceHolder from "../assets/img/Automotive.jpg";

const blogHeader = ref("");
const textAreaOne = ref("");
const textAreaTwo = ref("");
</script>

<template>
  <form class="font-inter p-2">
    <div class="flex flex-col gap-3">
      <div>
        <img class="border w-60 rounded-xl" :src="imagePlaceHolder" alt="" />
      </div>
      <div class="flex flex-col">
        <b>Blog Header</b>
        <input
          v-model="blogHeader"
          class="border p-2 rounded-md w-70"
          type="text"
          placeholder="Enter Title Of The Blog"
        />
      </div>
      <div>
        <textarea
          class="border w-100 h-30 p-1 rounded-md field-sizing-content"
          v-model="textAreaOne"
          placeholder="Enter The Context Of The Blog"
        ></textarea>
      </div>
      <div>
        <textarea
          class="border w-100 h-30 p-1 rounded-md field-sizing-content"
          v-model="textAreaTwo"
          placeholder="Enter The Context Of The Blog"
        ></textarea>
      </div>
    </div>
  </form>
</template>
