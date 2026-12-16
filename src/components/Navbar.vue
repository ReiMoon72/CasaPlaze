<script setup>
import { ref } from "vue";
import logoLaguerta from "../assets/img/laguertaLogo.png";
import { Menu } from "@lucide/vue";
import { useRouter } from "vue-router";

const navbarLink = ref(true);
const signinOpen = ref(true);

const OpenNavbar = () => {
  navbarLink.value = !navbarLink.value;
  signinOpen.value = !signinOpen.value;
};

const router = useRouter();

const loginButton = () => {
  router.push("/login");
};

const signinButton = () => {
  router.push("/signin");
};
</script>

<template>
  <nav class="bg-black font-inter p-3 text-white">
    <div class="flex justify-between items-center flex-col md:flex-row">
      <div class="flex items-center gap-50">
        <img class="w-30" :src="logoLaguerta" alt="Laguerta Logo" />
        <button class="md:hidden" @click="OpenNavbar">
          <Menu
            class="duration-300"
            :class="navbarLink ? `rotate-90` : `rotate-0`"
          />
        </button>
      </div>
      <!--All route-->
      <div
        class="md:flex items-center md:gap-10 gap-5 py-3 justify-center md:flex-row flex-col hidden"
        v-show="navbarLink"
      >
        <router-link class="relative group py-2" to="/"
          >HOME
          <span
            class="absolute bottom-0 left-0 h-[2px] w-0 bg-orange-500 transition-all duration-300 ease-out group-hover:w-full"
          ></span>
        </router-link>
        <router-link class="relative group py-2" to="/about"
          >ABOUT
          <span
            class="absolute bottom-0 left-0 h-[2px] w-0 bg-orange-500 transition-all duration-300 ease-out group-hover:w-full"
          ></span>
        </router-link>
        <router-link class="relative group py-2" to="/categories"
          >CATEGORIES
          <span
            class="absolute bottom-0 left-0 h-[2px] w-0 bg-orange-500 transition-all duration-300 ease-out group-hover:w-full"
          ></span>
        </router-link>
        <router-link class="relative group py-2" to="/apply-as-seller"
          >APPLY SELLER
          <span
            class="absolute bottom-0 left-0 h-[2px] w-0 bg-orange-500 transition-all duration-300 ease-out group-hover:w-full"
          ></span>
        </router-link>
        <router-link class="relative group py-2" to="/contact"
          >CONTACT
          <span
            class="absolute bottom-0 left-0 h-[2px] w-0 bg-orange-500 transition-all duration-300 ease-out group-hover:w-full"
          ></span>
        </router-link>
      </div>
      <!--Log-In / Sign - Up Button-->
      <div>
        <div
          class="font-semibold flex items-center gap-5 py-5 "
          v-show="signinOpen"
        >
          <button
            class="border-[1px] p-1.5 w-23 rounded-md cursor-pointer"
            @click="loginButton"
          >
            Log In
          </button>
          <button
            class="bg-midOrange p-1.5 w-23 rounded-md cursor-pointer"
            @click="signinButton"
          >
            Sign up
          </button>
        </div>
      </div>
    </div>
  </nav>
</template>
