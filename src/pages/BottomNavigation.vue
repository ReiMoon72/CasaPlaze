<script setup>
import { House, Info, List, Clipboard, PhoneCall } from "@lucide/vue";
import { ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

const goHomeButton = () => {
  router.push("/");
};

const goAboutButton = () => {
  router.push("/about");
};

const goCategoryButton = () => {
  router.push("/categories");
};

const goApplyButton = () => {
  router.push("/apply-as-seller");
};

const goContactButton = () => {
  router.push("/contact");
};
</script>

<template>
  <nav class="font-inter p-2 fixed bottom-0 left-0 w-full z-50">
    <div>
      <div
        class="flex justify-evenly items-center bg-white/30 backdrop-blur-lg py-2 rounded-full"
      >
        <div>
          <button
            class="cursor-pointer active:text-gray duration-150"
            @click="goHomeButton"
          >
            <House :size="30" nonScalingStroke :strokeWidth="2" />
          </button>
        </div>
        <div>
          <button
            class="cursor-pointer active:text-gray duration-150"
            @click="goAboutButton"
          >
            <Info :size="30" nonScalingStroke :strokeWidth="2" />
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
            @click="goApplyButton"
          >
            <Clipboard :size="30" nonScalingStroke :strokeWidth="2" />
          </button>
        </div>
        <div>
          <button
            class="cursor-pointer active:text-gray duration-150"
            @click="goContactButton"
          >
            <PhoneCall :size="30" nonScalingStroke :strokeWidth="2" />
          </button>
        </div>
      </div>
    </div>
  </nav>
</template>
