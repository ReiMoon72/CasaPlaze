<script setup>
import { ref } from "vue";
import FooterLogo from "../assets/img/Footer_Logo.png";
</script>

<template>
  <footer class="bg-darkGray text-white font-inter p-2">
    <div>
      <div>
        <img class="w-50" :src="FooterLogo" alt="" />
        <p class=" text-[13px]">
          Your Casa Laguerta shopping website <br />
          with quality product, price, and better shopping <br />
          experience every day you shopping.
        </p>
      </div>
    </div>
  </footer>
</template>
