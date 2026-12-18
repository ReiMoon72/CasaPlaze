<script setup>
import { Home, List, Percent, Wifi } from "@lucide/vue";
import { ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();
</script>

<template>
  <nav class="font-inter p-2 fixed bottom-0 left-0 w-full z-50">
    <div>
      <div
        class="flex justify-around items-center bg-white/30 backdrop-blur-lg py-2 rounded-full"
      >
        <div>
          <router-link
            class="cursor-pointer active:text-gray duration-150"
            active-class=""
            to="/home-dashboard"
          >
            <Home :size="30" nonScalingStroke :strokeWidth="2" />
          </router-link>
        </div>
        <div>
          <router-link
            class="cursor-pointer active:text-gray duration-150"
            @click="goCategoryrouter - link"
            to="/product-categories"
          >
            <List :size="30" nonScalingStroke :strokeWidth="2" />
          </router-link>
        </div>
        <div>
          <router-link
            class="cursor-pointer active:text-gray duration-150"
            to="/deals"
          >
            <Percent :size="30" nonScalingStroke :strokeWidth="2" />
          </router-link>
        </div>
        <div>
          <router-link
            class="cursor-pointer active:text-gray duration-150"
            to="blog"
          >
            <Wifi :size="30" nonScalingStroke :strokeWidth="2" />
          </router-link>
        </div>
      </div>
    </div>
  </nav>
</template>
