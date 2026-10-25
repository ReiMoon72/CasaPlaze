<script setup>
import { Tag } from "@lucide/vue";
import { onMounted, ref } from "vue";
import { useRouter } from "vue-router";
import { productPost } from "../services/ApiUrl";
import { productImageCreating } from "../store/ImageCreating";

const imageCreating = productImageCreating();
const router = useRouter();
const productPrice = ref("");
const productStock = ref("");
const productCategory = ref("");
const productsName = ref("");
const productDescription = ref("");

const goBack = () => {
  router.push("/product-form");
};

//Publish the file
const publishProduct = () => {
  const fileImage = imageCreating.imageFile; //Will take the image that come from the pinia

  if (!fileImage) return alert("Upload a File First");
  if (productPrice.value === "" || productStock.value === "") {
    alert("Put a Stock Or Price First");
  }

  const readerFile = new FileReader();
  readerFile.onload = async () => {
    try {
      await productPost.post("/pricing", {
        productsName: productsName.value,
        productCategory: productCategory.value,
        productDescription: productDescription.value,
        productPrice: Number(productPrice.value),
        productStock: Number(productStock.value),
        image: readerFile.result.split(",")[1],
      });
      imageCreating.imageSet(null);
      router.push("/products");
    } catch (error) {
      console.error(error);
      alert("Product Publish Failed");
    }
  };
  readerFile.readAsDataURL(fileImage);
};

//localItem from CreateProductForm.vue

onMounted(() => {
  productCategory.value = localStorage.getItem("categoryProduct");
  productsName.value = localStorage.getItem("productName");
  productDescription.value = localStorage.getItem("productDescription");
});
</script>

<template>
  <main class="p-5 font-inter shadow-2xl rounded-md w-200">
    <div>
      <!--Acts Like the header-->
      <div class="flex items-center gap-2">
        <Tag class="bg-orange-200 p-2 rounded-xl" size="50" color="orange" />
        <div>
          <b class="text-2xl">Pricing & Stock</b>
          <p class="text-[12px]">
            Set you product Price and Stock For your product
          </p>
        </div>
      </div>
      <form class="font-inter p-2">
        <div class="grid grid-cols-1 gap-2">
          <div class="flex flex-col">
            <label>Price<span class="text-red-600">*</span></label>
            <input
              class="border-2 rounded-md p-[3px]"
              v-model="productPrice"
              type="number"
            />
          </div>
          <!--Stock-->
          <div class="flex justify-between flex-col">
            <div class="flex flex-col">
              <label>Stock<span class="text-red-600">*</span></label>
              <input
                class="border-2 rounded-md p-[3px]"
                v-model="productStock"
                type="number"
              />
            </div>
          </div>
        </div>
      </form>
      <!--Btn-->
      <div class="flex gap-5 p-2">
        <button
          class="bg-navy p-1 text-white w-30 rounded-md cursor-pointer"
          @click="goBack"
        >
          <- Back
        </button>
        <button
          class="bg-midOrange p-1 text-white w-30 rounded-md cursor-pointer"
          @click="publishProduct"
        >
          Publish ->
        </button>
      </div>
    </div>
  </main>
</template>
