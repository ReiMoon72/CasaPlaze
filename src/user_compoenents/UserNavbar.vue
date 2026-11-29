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
const searchBar = ref("");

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

const searchItem = () => {
  if (!searchBar.value.trim()) {
    return alert("The Input Has no Value.");
  } else {
    router.push({
      name: "SearchResults",
      query: { q: searchBar.value },
    });
  }
};
</script>

<template>
  <nav class="font-inter bg-black p-4 text-white">
    <div class="flex justify-between items-center flex-col md:flex-row gap-3">
      <!--For Logo-->
      <div class="flex items-center md:gap-30">
        <img class="w-35 cursor-pointer" :src="logoimage" alt="Website Logo" />
        <button
          @click="navigationShow"
          class="bg-midOrange p-[7px] rounded-md md:hidden"
        >
          <Menu
            class="transition-transform duration-400"
            :class="navigationLinksShow ? `rotate-180` : ``"
          />
        </button>
      </div>
      <!--Search Bar-->
      <div
        class="flex items-center md:gap-18 gap-6 lg:flex-row md:flex-row flex-col"
        v-show="navigationLinksShow"
      >
        <div class="flex gap-2 flex-col md:flex-row items-center">
          <input
            class="border text-white p-[7px] rounded-md md:w-100 w-60 focus:border-midOrange focus:outline-none"
            type="text"
            v-model="searchBar"
            placeholder="Search For Products..."
          />
          <button
            class="bg-midOrange p-2 rounded-md md:w-[130px] w-30 cursor-pointer"
            @click="searchItem"
          >
            Search
          </button>
        </div>
        <!--Navigation Links-->
        <div class="flex gap-5 flex-col lg:flex-row md:flex-row">
          <router-link
            class="flex flex-col items-center hover:text-midOrange duration-300 hover:underline hover:underline-offset-6"
            active-class="underline underline-offset-6"
            to="/home-dashboard"
          >
            <Home size="20" />
            <p class="text-[15px]">Home</p>
          </router-link>
          <router-link
            class="flex flex-col items-center hover:text-midOrange duration-300 hover:underline hover:underline-offset-6"
            active-class="underline underline-offset-6"
            to="/product-categories"
          >
            <ScanBox size="20" />
            <p class="text-[15px]">Categories</p>
          </router-link>
          <router-link
            class="flex flex-col items-center hover:text-midOrange duration-300 hover:underline hover:underline-offset-6"
            active-class="underline underline-offset-6"
            to="/deals"
          >
            <TagIcon size="20" />
            <p class="text-[15px]">Deals</p>
          </router-link>
          <router-link
            class="flex flex-col items-center hover:text-midOrange duration-300 hover:underline hover:underline-offset-6"
            active-class="underline underline-offset-6"
            to="/blog"
          >
            <Rss size="20" />
            <p class="text-[15px]">Blog</p>
          </router-link>
        </div>
        <!--Username-->
        <div class="hover:text-midOrange">
          <button class="flex gap-2 cursor-pointer" @click="dropDownButton">
            Welcome Back
            <ArrowDown
              :class="dropDownLogout ? `rotate-180 duration-300` : ``"
              class="transition-transform hover:rotate-180"
            />
          </button>
        </div>
        <!--Drop Down-->
        <!--Login And Profile-->
        <div
          class="bg-navy p-2 w-37 text-center absolute md:top-14 md:left-[1200px] top-115 rounded-md"
          v-show="dropDownLogout"
        >
          <div class="flex flex-col gap-2 items-center">
            <span class="font-semibold">{{ authenUser.user?.name }}</span>
            <button class="hover:text-midOrange duration-300">Settings</button>
            <button class="hover:text-midOrange duration-300">Profile</button>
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
