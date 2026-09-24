<script setup>
import { Hand, Menu } from "@lucide/vue";
import logoimage from "../assets/img/laguertaLogo.png";
import { userAuthentication } from "../store/authentication.js";
import { ref } from "vue";

const authenUser = userAuthentication();
const navigationLinksShow = ref(true)

const navigationShow = () => {
    navigationLinksShow.value = !navigationLinksShow.value;
}
</script>

<template>
  <nav class="font-inter bg-black p-2 text-white">
    <div class="flex justify-between items-center flex-col md:flex-row gap-3">
      <!--For Logo-->
      <div class="flex items-center gap-30">
        <img class="w-40" :src="logoimage" alt="Website Logo" />
        <button
          @click="navigationShow"
          class="bg-midOrange p-[7px] rounded-md md:hidden"
        >
          <Menu />
        </button>
      </div>
      <!--Search Bar-->
      <div class="flex items-center md:gap-15 gap-6 md:flex-row flex-col" v-show="navigationLinksShow">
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
          <router-link>Reports</router-link>
        </div>
        <!--Username-->
        <div>
          <p class="flex gap-2">
            Hello There <Hand color="yellow" />
            <span class="font-semibold">{{ authenUser.user?.name }}</span>
          </p>
        </div>
      </div>
    </div>
  </nav>
</template>
