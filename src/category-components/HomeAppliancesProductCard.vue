<script setup>
import { ref, onMounted } from "vue";
import homeAppliancesImage from "../assets/img/HomeAppliances.jpg";
import { productAppliances } from "../services/ApiUrl.js";

const productAppliancesFetch = ref([]);
const loadingWidget = ref(false);

onMounted(async () => {
  loadingWidget.value = true;
  try {
    const { data } = await productAppliances.get("/home-appliances");
    productAppliancesFetch.value = data;
  } catch (error) {
    console.log("Error Happaned", error);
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
      <div class="bg-navy text-white md:w-[15rem] w-[11rem] rounded-xl">
        <img
          class="rounded-t-xl w-70"
          :src="homeAppliancesImage"
          alt="ClothesImagePlaceHolder"
        />
        <div class="p-2 flex flex-col justify-baseline items-baseline gap-1">
          <b class="text-[13px]">Product Name</b>
          <p class="text-[13px]">Product Price: PHP 48.55</p>
          <p class="text-[13px]">Product Stock</p>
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
