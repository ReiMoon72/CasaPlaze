<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();
</script>

<template>
  <nav class="font-inter">
    <div class="font-semibold flex items-center justify-between p-3">
        <p>HOT DEALS</p>
        <button>VIEW MORE</button>
    </div>
  </nav>
</template>
