<script setup>
import { ref } from "vue";
import { userAuthentication } from "../store/authentication.js";
import { useRouter } from "vue-router";

const router = useRouter();
const authentication = userAuthentication();

const adminLogoutButton = () => {
  authentication.loadUser();    
  router.push("/");
};
</script>

<template>
  <main class="font-inter">
    <div class="flex items-center p-2 gap-2">
      <div>
        <b class="text-[19px]">Log out:</b>
      </div>
      <div>
        <button
          class="bg-midOrange text-white p-2 w-30 rounded-md cursor-pointer"
          @click="adminLogoutButton"
        >
          Log Out
        </button>
      </div>
    </div>
  </main>
</template>
