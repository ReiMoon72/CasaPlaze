<script setup>
import { ref } from "vue";
import { userAuthentication } from "../store/authentication.js";

const authenUser = userAuthentication();
</script>

<template>
  <div>
    <p>
      Hello <span class="font-bold">{{ authenUser.user?.name }}</span>
    </p>
  </div>
</template>
