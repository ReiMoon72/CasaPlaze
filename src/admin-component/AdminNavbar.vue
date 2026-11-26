<script setup>
import { ref } from "vue";
import adminlogonavbar from "../assets/img/Footer_Logo.png";
import {
  Home,
  User,
  Store,
  Settings,
  ChartColumn,
  Rss,
  ChevronDown,
} from "@lucide/vue";
import { userAuthentication } from "../store/authentication.js";
import { useRouter } from "vue-router";

const authen = userAuthentication();
const popUpAdmin = ref(false);
const router = useRouter();

const arrowUpButton = () => {
  popUpAdmin.value = !popUpAdmin.value;
};

const adminLogOutButton = () => {
  router.push("/");
  authen.logout();
};
</script>

<template>
  <nav class="bg-navy min-h-screen">
    <div class="flex flex-col">
      <div>
        <img class="p-2 w-50" :src="adminlogonavbar" alt="" />
      </div>
      <div class="flex flex-col text-white p-3 gap-5">
        <router-link
          :to="{ name: 'AdminDashbaord' }"
          class="flex gap-2 items-center hover:bg-midOrange p-3 max-w-3xl rounded-md hover:zoom-105 duration-300"
          ><Home /> Home</router-link
        >
        <router-link
          :to="{ name: 'SellerPage' }"
          class="flex gap-2 items-center hover:bg-midOrange p-3 max-w-3xl rounded-md hover:zoom-105 duration-300"
          ><User />Sellers</router-link
        >
        <router-link
          :to="{ name: 'SellerApplicants' }"
          class="flex gap-2 items-center hover:bg-midOrange p-3 max-w-3xl rounded-md hover:zoom-105 duration-300"
          ><User />Applicants</router-link
        >
        <router-link
          class="flex gap-2 items-center hover:bg-midOrange p-3 max-w-3xl rounded-md hover:zoom-105 duration-300"
          :to="{ name: 'BlogAdminCreation' }"
          ><Rss />Blog</router-link
        >
      </div>
      <div class="w-48 p-2 flex flex-col">
        <div
          class="text-white bg-white/20 p-4 h-30 text-white shadow-lg backdrop-blur-md rounded-xl flex flex-col gap-5 w-ful"
          v-show="popUpAdmin"
        >
          <button
            class="bg-white/20 p-2 text-[12px] text-white shadow-lg backdrop-blur-md rounded-xl w-full cursor-pointer"
            @click="adminLogOutButton"
          >
            Log Out
          </button>
          <button
            class="bg-white/20 p-2 text-[12px] text-white shadow-lg backdrop-blur-md rounded-xl w-full cursor-pointer"
            @click="adminDarkModeButton"
          >
            Dark Mode
          </button>
        </div>
        <div class="absolute bottom-2 w-45">
          <button
            class="bg-white/20 p-1.5 text-white shadow-lg backdrop-blur-md rounded-xl w-full cursor-pointer flex justify-around"
            @click="arrowUpButton"
          >
            {{ authen.user?.name }}
            <ChevronDown
              :class="
                popUpAdmin ? 'rotate-180 duration-300' : 'rotate-0 duration-300'
              "
            />
          </button>
        </div>
      </div>
    </div>
  </nav>
</template>
