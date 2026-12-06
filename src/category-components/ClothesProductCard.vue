<script setup>
import { onMounted, ref } from "vue";
import clotchesProduct from "../assets/img/clotchesProduct.jpg";
import { productClothes } from "../services/ApiUrl.js";

const clotchProducts = ref([]);
const loadingWidget = ref(false);

onMounted(async () => {
  loadingWidget.value = true;
  try {
    const { data } = await productClothes.get("/clothes-products");
    clotchProducts.value = data;
  } catch (error) {
    console.log("Error Happended", error);
  } finally {
    loadingWidget.value = false;
  }
});
</script>

<template>
  <main class="font-inter p-2">
    <div
      class="grid md:grid-cols-4 grid-cols-2 grid-row-1 gap-7 p-3 place-items-center"
    >
      <div class="flex items-center gap-3" v-if="clotchProducts.length === 0">
        <div
          class="bg-blue-900 w-5 h-5 rounded-full animate-bounce duration-100"
        ></div>
        <p class="text-[16px]">No Product Found...</p>
      </div>
      <div v-if="loadingWidget">
        <p>Loading...</p>
      </div>
      <div
        class="bg-navy text-white md:w-[15rem] w-[11rem] rounded-xl"
        v-for="clothesProduct in clotchProducts"
        :key="clothesProduct.product_id"
      >
        <img
          class="rounded-t-xl w-70"
          :src="`/api/products/${clothesProduct.product_id}/image`"
          alt="ClothesImagePlaceHolder"
        />
        <div class="p-2 flex flex-col justify-baseline items-baseline gap-1">
          <b class="text-[13px]">{{ clothesProduct.product_name }}</b>
          <p class="text-[13px]">
            Product Price: PHP {{ clothesProduct.product_price }}
          </p>
          <p class="text-[13px]">{{ clothesProduct.product_stock }}</p>
        </div>
        <div class="">
          <button class="cursor-pointer bg-midOrange w-full rounded-b-xl p-1">
            View
          </button>
        </div>
      </div>
    </div>
  </main>
</template>
