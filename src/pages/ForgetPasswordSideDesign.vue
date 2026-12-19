<script setup>
import { House, ArrowLeft } from "@lucide/vue";
import { ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

const goBackHomeButton = () => {
  router.push("/");
};
</script>

<template>
  <main
    class="font-inter p-6 w-[375px] bg-navy md:min-h-screen md:w-130 text-white"
  >
    <div class="flex flex-col gap-42 p-5">
      <div class="flex md:items-center flex-col gap-3">
        <div class="flex items-center gap-2">
          <House class="bg-midOrange p-2 rounded-lg text-black" size="40" />
          <b class="text-white text-[18px]">Casa Laguerta</b>
        </div>
        <button
          class="md:hidden flex bg-white text-black p-2 rounded-full mr-auto"
          @click="goBackHomeButton"
        >
          <ArrowLeft />
        </button>
      </div>
      <div class="hidden md:flex flex-col gap-5">
        <b class="text-3xl"
          >Back in your account <br />
          in three steps.</b
        >
        <div class="flex flex-col gap-2">
          <div class="flex items-center gap-2">
            <p
              class="bg-midOrange p-1 w-8 text-center rounded-full text-black font-semibold"
            >
              1
            </p>
            <p>Enter the email you signed up with</p>
          </div>
          <div class="flex items-center gap-2">
            <p
              class="bg-midOrange p-1 w-8 text-center rounded-full text-black font-semibold"
            >
              2
            </p>
            <p>Create a new password</p>
          </div>
          <div class="flex items-center gap-2">
            <p
              class="bg-midOrange p-1 w-8 text-center rounded-full text-black font-semibold"
            >
              3
            </p>
            <p>Confirm it and sign in</p>
          </div>
        </div>
      </div>
    </div>
  </main>
</template>
