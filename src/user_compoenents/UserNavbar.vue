<script setup>
import { ArrowDown, Home, Menu, ScanBox, TagIcon, Rss } from "@lucide/vue";
import logoimage from "../assets/img/laguertaLogo.png";
import { userAuthentication } from "../store/authentication.js";
import { ref } from "vue";
import { useRouter } from "vue-router";

const authenUser = userAuthentication();
const navigationLinksShow = ref(true);
const dropDownLogout = ref(false);
const router = useRouter();

const navigationShow = () => {
  navigationLinksShow.value = !navigationLinksShow.value;
};

//For Drop Down Button
const dropDownButton = () => {
  dropDownLogout.value = !dropDownLogout.value;
};

const logoutButton = () => {
  authenUser.logout();
  router.push("/");
};
</script>

<template>
  <nav class="font-inter bg-black p-2 text-white">
    <div class="flex justify-between min-w-screen items-center flex-col lg:flex-row md:flex-row gap-3">
      <!--For Logo-->
      <div class="flex items-center lg:gap-[840px] md:gap-30">
        <img class="w-35" :src="logoimage" alt="Website Logo" />
        <button
          @click="navigationShow"
          class="bg-midOrange p-[7px] rounded-md lg:block md:hidden"
        >
          <Menu />
        </button>
      </div>
      <!--Search Bar-->
      <div
        class="flex items-center min-w-screen md:gap-18 gap-6 lg:flex-row md:flex-row flex-col"
        v-show="navigationLinksShow"
      >
        <div class="flex gap-2 flex-col md:flex-row items-center">
          <input
            class="border-[1px] text-white p-[7px] rounded-md md:w-100 w-60"
            type="text"
            v-model="searchBar"
            placeholder="Search For Products..."
          />
          <button
            class="bg-midOrange p-2 rounded-md md:w-[130px] w-30 cursor-pointer"
          >
            Search
          </button>
        </div>
        <!--Navigation Links-->
        <div class="flex gap-5 flex-col lg:flex-row md:flex-row">
          <router-link class="flex flex-col items-center" active-class="underline underline-offset-6" to="/home-dashboard">
            <Home size="20" />
            <p class="text-[15px]">Home</p>
          </router-link>
          <router-link class="flex flex-col items-center" active-class="underline underline-offset-6" to="/product-categories">
            <ScanBox size="20" />
            <p class="text-[15px]">Categories</p>
          </router-link>
          <router-link class="flex flex-col items-center" active-class="underline underline-offset-6">
            <TagIcon size="20" />
            <p class="text-[15px]">Deals</p>
          </router-link>
          <router-link class="flex flex-col items-center" active-class="underline underline-offset-6">
            <Rss size="20" />
            <p class="text-[15px]">Blog</p>
          </router-link>
            
        </div>
        <!--Username--> 
        <div>
          <button class="flex gap-2 cursor-pointer" @click="dropDownButton">
            Welcome Back <ArrowDown />
          </button>
        </div>
        <!--Drop Down-->
        <!--Login And Profile-->
        <div
          class="bg-navy p-2 w-37 text-center absolute md:top-14 md:left-[1200px] top-91 rounded-md"
          v-show="dropDownLogout"
        >
          <div class="flex flex-col gap-2 items-center">
            <span class="font-semibold">{{ authenUser.user?.name }}</span>
            <p>Settings</p>
            <button>Profile</button>
            <button
              class="bg-midOrange p-1.5 w-30 rounded-md cursor-pointer"
              @click="logoutButton"
            >
              Log Out
            </button>
          </div>
        </div>
      </div>
    </div>
  </nav>
</template>
