<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { userAuthentication } from "../store/authentication.js";

const router = useRouter();
const authenUser = userAuthentication();

const backToMenu = () => {
    router.push("/dashboard")
}
</script>

<template>
  <nav class="font-inter p-5">
    <div>
      <div>
        <button class="font-semibold cursor-pointer" @click="backToMenu">
          <- Back to main menu
        </button>
      </div>
    </div>
  </nav>
</template>
