<script setup>
import { ref, onMounted } from "vue";
import homeAppliancesImage from "../assets/img/HomeAppliances.jpg";
import { productAutomotiveAPI } from "../services/ApiUrl.js";

const productAutomotive = ref([]);
const loadingWidget = ref(false);

onMounted(async () => {
  loadingWidget.value = true;
  try {
    const { data } = await productAutomotiveAPI.get("/automotive");
    productAutomotive.value = data;
  } catch (error) {
    console.log("Error Happened");
  } finally {
    loadingWidget.value = false;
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
        v-for="productAutmotive in productAutomotive"
        :key="productAutmotive.product_id"
      >
        <img
          class="rounded-t-xl w-70"
          :src="homeAppliancesImage"
          alt="ClothesImagePlaceHolder"
        />
        <div class="p-2 flex flex-col justify-baseline items-baseline gap-1">
          <b class="text-[13px]">{{ productAutmotive.product_name }}</b>
          <p class="text-[13px]">PHP {{ productAutmotive.product_price }}</p>
          <p class="text-[13px]">{{ productAutmotive.product_stock }}</p>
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
