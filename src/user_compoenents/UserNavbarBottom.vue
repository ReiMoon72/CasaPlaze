<script setup>
import { Home, List, Percent, Wifi } from "@lucide/vue";
import { ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

const goHomeButton = () => {
  router.push("/home-dashboard")
};

const goCategoryButton = () => {
  router.push("/product-categories")
};

const goDiscountButton = () => {
  router.push("/deals")
};

const goBlogButton = () => {
  router.push("/blog")
};
</script>

<template>
  <nav class="font-inter p-2 fixed bottom-0 left-0 w-full z-50">
    <div>
      <div
        class="flex justify-around items-center bg-white/30 backdrop-blur-lg py-2 rounded-full"
      >
        <div>
          <button
            class="cursor-pointer active:text-gray duration-150"
            @click="goHomeButton"
          >
            <Home :size="30" nonScalingStroke :strokeWidth="2" />
          </button>
        </div>
        <div>
          <button
            class="cursor-pointer active:text-gray duration-150"
            @click="goCategoryButton"
          >
            <List :size="30" nonScalingStroke :strokeWidth="2" />
          </button>
        </div>
        <div>
          <button
            class="cursor-pointer active:text-gray duration-150"
            @click="goDiscountButton"
          >
            <Percent :size="30" nonScalingStroke :strokeWidth="2" />
          </button>
        </div>
        <div>
          <button
            class="cursor-pointer active:text-gray duration-150"
            @click="goBlogButton"
          >
            <Wifi :size="30" nonScalingStroke :strokeWidth="2" />
          </button>
        </div>
      </div>
    </div>
  </nav>
</template>
