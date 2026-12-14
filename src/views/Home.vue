<script setup>
import { ref } from "vue";
import Categories from "../pages/Categories.vue";
import DiscountPromo from "../pages/DiscountPromo.vue";
import Offers from "../pages/Offers.vue";
import HomeHeader from "../pages/HomeHeader.vue";
</script>

<template>

  <HomeHeader />
  <!--Categories Area-->
  <main>
    <Categories />
  </main>

  <main>
    <DiscountPromo />
  </main>

  <main>
    <Offers />
  </main>
</template>
