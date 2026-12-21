<script setup>
import { ref } from "vue";
import placeHolderImage from "../assets/img/Automotive.jpg";
import { useRouter } from "vue-router";

const router = useRouter();

const goBackButtonBlog = () => {
  router.push("/blog");
};
</script>

<template>
  <header class="font-inter p-5 text-white bg-navy">
    <div>
      <button class="cursor-pointer" @click="goBackButtonBlog"><- Back</button>
    </div>
  </header>

  <main class="font-inter p-2">
    <div class="flex flex-col items-center gap-10">
      <div>
        <img
          class="p-2 border rounded-md w-70"
          :src="placeHolderImage"
          alt="PlaceHolderImage"
        />
      </div>
      <!--For Text-->
      <div class="p-2 flex flex-col items-center gap-5">
        <b class="text-3xl">Title Of The Blog</b>
        <p class="text-[15px] text-left whitespace-normal w-180">
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Fugit sed
          illum eum rem, tenetur rerum aliquid. Id soluta neque, rem veritatis
          iusto quidem sit dolor quos, officia delectus quis libero.
        </p>
        <p class="text-[15px] text-left whitespace-normal w-180">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Velit
          numquam unde dolores sed quae ducimus nesciunt a impedit quo obcaecati
          dolore, placeat, vel blanditiis culpa eveniet eum beatae magnam
          voluptates.
        </p>
      </div>
    </div>
  </main>
</template>
