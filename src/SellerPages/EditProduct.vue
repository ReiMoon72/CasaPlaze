<script setup>
import { ref, onMounted } from "vue";
import SellerPlaceholder from "../assets/img/clotchesProduct.jpg";
import EditForm from "../SellerComponent/EditForm.vue";
import HeaderEditProduct from "../SellerComponent/HeaderEditProduct.vue";
import { productImageFetch } from "../services/ApiUrl.js";

const imageProductFetchs = ref([]);

onMounted(async () => {
  try {
    const { data } = await productImageFetch.get("/edit-product");
    imageProductFetchs.value = data;
  } catch (error) {
    console.log("Image Cannot Fetch" + error);
  }
});
/*
TODO: 

In this one, when the seller click the button, the seller can Edit the item.
Either it was a Price, name, image, stock, or category.

Image Fetch Task Day 2 - Ongoing

Now for the next day i need to make a new Model and controlle for the EditProduct.vue file since i cannot 
reuse the same model and controller i make in the ProductCardSearch.vue.
*/
</script>

<template>
  <HeaderEditProduct />

  <main class="font-inter">
    <div class="flex justify-around items-center">
      <div
        class="p-15"
        v-for="productFetch in imageProductFetchs"
        :key="productFetch.product_id"
      >
        <img
          class="w-100 rounded-xl"
          :src="`/api/edit-product/${productFetch.product_id}/image`"
          alt="productFetch.product_name"
        />
      </div>
      <div>
        <EditForm />
      </div>
    </div>
  </main>
</template>
