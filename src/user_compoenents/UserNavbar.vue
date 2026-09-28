<script setup>
import { ArrowDown, Hand, Menu } from "@lucide/vue";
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
    <div class="flex justify-between items-center flex-col md:flex-row gap-3">
      <!--For Logo-->
      <div class="flex items-center gap-30">
        <img class="w-35" :src="logoimage" alt="Website Logo" />
        <button
          @click="navigationShow"
          class="bg-midOrange p-[7px] rounded-md md:hidden"
        >
          <Menu />
        </button>
      </div>
      <!--Search Bar-->
      <div
        class="flex items-center md:gap-18 gap-6 md:flex-row flex-col"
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
        <div class="flex gap-3 flex-col md:flex-row">
          <router-link>Home</router-link>
          <router-link>Categories</router-link>
          <router-link>Deals</router-link>
          <router-link>News</router-link>
        </div>
        <!--Username-->
        <div>
          <button class="flex gap-2 cursor-pointer" @click="dropDownButton">
            Welcome Back <ArrowDown />
          </button>
        </div>
        <!--Drop Down-->
        <div
          class="bg-navy p-2 w-37 text-center absolute md:top-14 md:left-[1200px] top-91 rounded-md"
          v-show="dropDownLogout"
        >
          <div class="flex flex-col gap-2 items-center">
            <span class="font-semibold">{{ authenUser.user?.name }}</span>
            <p>Settings</p>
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
