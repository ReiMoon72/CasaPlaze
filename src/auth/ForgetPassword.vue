<script setup>
import { ref } from "vue";
import ForgetPasswordSideDesign from "../pages/ForgetPasswordSideDesign.vue";
import ForgetPasswordCard from "../pages/ForgetPasswordCard.vue";
</script>

<template>
  <main>
    <div class="flex justify-between items-center flex-col md:flex-row">
      <div>
        <ForgetPasswordSideDesign />
      </div>
      <div class="m-auto">
        <ForgetPasswordCard />
      </div>
    </div>
  </main>
</template>
