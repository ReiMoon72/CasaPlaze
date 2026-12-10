<script setup>
import { ref, onMounted } from "vue";
import homeAppliancesImage from "../assets/img/HomeAppliances.jpg";
import { productFoodssss } from "../services/ApiUrl.js";

const productsFetch = ref([]);

onMounted(async () => {
  try {
    const { data } = await productFoodssss.get("/foods-fruits");
    productsFetch.value = data;
  } catch (error) {
    console.log("Error Happened", error);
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
        v-for="productss in productsFetch"
        :key="productss.product_id"
      >
        <img
          class="rounded-t-xl w-70"
          :src="`/api/foods-fruits/${productss.product_id}/imageFetchProducts`"
          alt="ClothesImagePlaceHolder"
        />
        <div class="p-2 flex flex-col justify-baseline items-baseline gap-1">
          <b class="text-[13px]">{{ productss.product_name }}</b>
          <p class="text-[13px]">PHP {{ productss.product_price }}</p>
          <p class="text-[13px]">{{ productss.product_stock }}</p>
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
