<script setup>
import { PaperBag, Headset } from "@lucide/vue";
import LoginLeftImage from "../assets/img/backgroundHomeImage.png";
</script>

<template>
  <main
    class="h-160 md:w-190 lg:w-140 w-[375px] bg-center bg-cover font-inter text-white p-3"
    :style="{ backgroundImage: `url(${LoginLeftImage})` }"
  >
    <div class="md:w-186 sm: w-full flex flex-col justify-center items-start p-8 gap-[9px] lg:w-187">
      <div>
        <p class="text-4xl font-semibold">
          Welcome Back to <br />
          <span class="text-midOrange">Casa Plaze Marketplace!</span>
        </p>
      </div>
      <!--For Small text-->
      <div>
        <p>
          Log in to continue shopping the best products, <br />
          exclusive deals, and more.
        </p>
      </div>
      <!--For Icon and text-->
      <div class=" flex flex-col gap-[30px] py-[10px]">
        <!--First-->
        <div class=" flex items-center gap-2">
          <PaperBag class="bg-gray p-[7px] rounded-full" size="50" />
          <div>
            <b>Wide Selection</b>
            <p class="text-[13px]">
              Browse throusands of products <br />
              across various categories.
            </p>
          </div>
        </div>
        <!--Second-->
        <div class=" flex items-center gap-2">
          <Headset class="bg-gray p-[7px] rounded-full" size="50" />
          <div>
            <b>Quality Customer Support</b>
            <p class="text-[13px]">
              Rest assure that you'll have <br />
              the best Customer Support.
            </p>
          </div>
        </div>
        <!--Third-->
        <div class=" flex items-center gap-2">
          <Headset class="bg-gray p-[7px] rounded-full" size="50" />
          <div>
            <b>Quality Customer Support</b>
            <p class="text-[13px]">
              Rest assure that you'll have <br />
              the best Customer Support.
            </p>
          </div>
        </div>
      </div>
    </div>
  </main>
</template>
