<script setup>
import { ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import NavbarLogo from "../assets/img/laguertaLogo.png";

const route = useRoute();

const router = useRouter();

const goLogInButton = () => {
  router.push("/login");
};

const goSignInAccountButton = () => {
  router.push("/signin");
};

const goBackHome = () => {
  router.push("/");
};
</script>

<template>
  <header class="bg-black font-inter text-white">
    <div class="flex justify-between items-center p-2 md:flex-row flex-col ">
      <div class="flex items-center gap-[10px]">
        <img class="p-2 w-[150px]" :src="NavbarLogo" alt="Logo" />
        <button
          class="bg-navy p-[6px] w-[80px] rounded-md cursor-pointer"
          @click="goBackHome"
        >
          Home
        </button>
      </div>
      <div>
        <div
          class="flex items-center gap-[15px]"
          v-if="!route.meta.hiddenSignIn"
        >
          <p class="text-[14px]">Already have a account?</p>
          <button
            class="border-[1px] w-[98px] p-1.5 rounded-md cursor-pointer"
            @click="goLogInButton"
          >
            Log In
          </button>
        </div>
        <div class="flex items-center gap-[15px]" v-else>
          <p class="text-[14px]">Still have no account?</p>
          <button
            class="border-[1px] w-[98px] p-1.5 rounded-md cursor-pointer border-midOrange text-midOrange"
            @click="goSignInAccountButton"
          >
            Sign In
          </button>
        </div>
      </div>
    </div>
  </header>
</template>
