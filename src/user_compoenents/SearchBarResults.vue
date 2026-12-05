<script setup>
import { ref, watch } from "vue";
import AutomovtiveImage from "../assets/img/Automotive.jpg";
import { useRoute } from "vue-router";
import { productFetchs } from "../services/ApiUrl.js";

const route = useRoute();
const error = ref("");
const loading = ref(false);
const productResults = ref([]);

async function productResult(productSearch) {
  loading.value = true;
  error.value = "";
  try {
    const { data } = await productFetchs.get("/search-result", {
      params: { search: productSearch },
    });
    productResults.value = data;
  } catch (error) {
    console.log("Error Happaned");
    error.value = "Error Has Occured";
  } finally {
    loading.value = false;
  }
}

watch(
  () => route.query.q,
  (newTerm) => productResult(newTerm || ""),
  { immediate: true },
);
</script>

<template>
  <main class="font-inter p-2">
    <div class="grid grid-cols-4 place-items-center place-content-center gap-2 p-3">
      <div
        class="flex flex-col gap-1 items-center justify-center"
        v-if="loading"
      >
        <p>Loading...</p>
        <div class="border w-8 animate-spin rounded-xl h-5"></div>
      </div>
      <div
        v-else
        class="bg-midOrange text-white p-2 w-fit flex flex-col gap-2 rounded-xl"
        v-for="product in productResults"
        :key="product.product_id"
      >
        <img class="w-50 rounded-xl" :src="AutomovtiveImage" alt="" />
        <div class="flex flex-col items-baseline gap-2">
          <b>{{ product.product_name }}</b>
          <b
            >Category:
            <span class="font-semibold">{{ product.product_category }}</span></b
          >
          <b
            >Available Stock:
            <span class="font-normal">{{ product.product_stock }}</span></b
          >
          <b
            >Price:
            <span class="font-normal">{{ product.product_price }}</span></b
          >
          <button
            class="cursor-pointer border border-white p-1.5 w-30 rounded-md font-semibold"
          >
            View Item
          </button>
        </div>
      </div>
    </div>
  </main>
</template>
