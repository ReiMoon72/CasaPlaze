<script setup>
import { ref } from "vue";
import SellerPlaceholder from "../assets/img/clotchesProduct.jpg";
import EditForm from "../SellerComponent/EditForm.vue";
import HeaderEditProduct from "../SellerComponent/HeaderEditProduct.vue";

//TODO:

/*
In this one, when the seller click the button, the seller can Edit the item.
Either it was a Price, name, image, stock, or category.
*/
</script>

<template>

<HeaderEditProduct />

  <main class="font-inter">
    <div class="flex justify-around items-center">
      <div class="p-15">
        <img class="w-100 rounded-xl" :src="SellerPlaceholder" alt="" />
      </div>
      <div>
        <EditForm />
      </div>
    </div>
  </main>
</template>
