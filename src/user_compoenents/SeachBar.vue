<script setup>
import { ref } from "vue";
import logoimage from "../assets/img/laguertaLogo.png";
import { userAuthentication } from "../store/authentication.js";
import { User, Search } from "@lucide/vue";
import { useRouter } from "vue-router";

const router = useRouter();
const searchItemProduct = ref("");
const authenUser = userAuthentication();

const backHome = () => {
  router.push("/home-dashboard");
};

function searchItemProductButton() {
  if (!searchItemProduct.value.trim()) {
    alert("The Input Has no Value");
  } else {
    router.push({
      name: "SearchResults",
      query: { q: searchItemProduct.value },
    });
  }
}
</script>

<template>
  <form
    class="font-inter p-3 bg-black text-white"
    @submit.prevent="searchItemProductButton"
  >
    <div class="flex items-center justify-between flex-col gap-3 md:flex-row">
      <div>
        <img
          class="w-35 cursor-pointer"
          @click="backHome"
          :src="logoimage"
          alt="Website Logo"
        />
      </div>
      <div class="flex items-center gap-4 relative flex-col md:flex-row">
        <input
          type="text"
          v-model="searchItemProduct"
          class="border border-white pl-10 pr-4 py-1.5 rounded-full focus:border-midOrange focus:outline duration-200 ease-in-out"
          placeholder="Search Item"
        />
        <Search
          class="absolute left-3 md:top1/2 top-1/5 md:translate-y-0 -translate-y-1/2"
        />
        <div>
          <button
            class="bg-navy p-[0.3rem] w-30 rounded-md cursor-pointer"
            type="submit"
          >
            {{ searchItemProduct ? "Searching..." : " Search" }}
          </button>
        </div>
      </div>
      <div class="flex flex-col gap-2 items-center">
        <span class="font-semibold flex items-center gap-2"
          ><User color="orange" size="23" /> {{ authenUser.user?.name }}</span
        >
      </div>
    </div>
  </form>
</template>
