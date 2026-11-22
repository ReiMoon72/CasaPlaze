<script setup>
import { ref } from "vue";
import adminlogonavbar from "../assets/img/Footer_Logo.png";
import { Home, User, Store, Settings, ChartColumn, Rss } from "@lucide/vue";
</script>

<template>
  <nav class="bg-navy min-h-screen">
    <div>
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
        <router-link
          class="flex gap-2 items-center hover:bg-midOrange p-3 max-w-3xl rounded-md hover:zoom-105 duration-300"
          :to="{ name: 'Report' }"
          ><ChartColumn />Reports</router-link
        >
        <router-link
          class="flex gap-2 items-center hover:bg-midOrange p-3 max-w-3xl rounded-md hover:zoom-105 duration-300"
          :to="{ name: 'SettingsAdmin' }"
          ><Settings />Settings</router-link
        >
      </div>
    </div>
  </nav>
</template>
