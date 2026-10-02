<script setup>
import { ref } from "vue";
import UserNavbar from "../user_compoenents/UserNavbar.vue";
import HeadCategory from "../assets/img/CategoriesHeader.png";
import ProductCardNavigation from "../user_compoenents/ProductCard&Navigation.vue";
</script>

<template>
  <UserNavbar />
  <header
    class="font-inter w-full md:h-60 bg-center bg-cover p-10 px-10 md:px-30"
    :style="{ backgroundImage: `url(${HeadCategory})` }"
  >
    <div>
      <b class="text-3xl"
        >Choose <br />
        <span class="text-midOrange">Many Of Categories</span></b
      >
      <p class="text-[12px]">
        Find many of the categories by your liking <br />
        with wide range of categories in the Casa Plaze <br />
        with great deal.
      </p>
    </div>
  </header>

  <!-- <main>
    <ProductCardNavigation />
  </main> -->
</template>
