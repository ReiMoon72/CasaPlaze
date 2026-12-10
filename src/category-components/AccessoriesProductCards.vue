<script setup>
import { ref, onMounted } from "vue";
import { productAccessories } from "../services/ApiUrl.js";

const productAccessoriess = ref([]);

onMounted(async () => {
  try {
    const { data } = await productAccessories.get("/accessories");
    productAccessoriess.value = data;
  } catch (error) {
    console.log("Error Happaned in Front-End", error);
  }
});
</script>

<template>
  <main class="font-inter p-2">
    <div
      class="grid md:grid-cols-4 grid-cols-2 grid-row-1 gap-7 place-items-center"
    >
      <div
        class="bg-navy text-white md:w-[15rem] w-[11rem] rounded-xl"
        v-for="accessoriesProducts in productAccessoriess"
        :key="accessoriesProducts.product_id"
      >
        <img
          class="rounded-t-xl w-70"
          :src="`/api/accessories/${accessoriesProducts.product_id}/fetchImageAccessories`"
          alt="ClothesImagePlaceHolder"
        />
        <div class="p-2 flex flex-col justify-baseline items-baseline gap-1">
          <b class="text-[13px]">{{ accessoriesProducts.product_name }}</b>
          <p class="text-[13px]">PHP {{ accessoriesProducts.product_price }}</p>
          <p class="text-[13px]">{{ accessoriesProducts.product_stock }}</p>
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
