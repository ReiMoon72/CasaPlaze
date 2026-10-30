<script setup>
import { ref, onMounted } from "vue";
import { Ellipsis } from "@lucide/vue";
import { productPost } from "../services/ApiUrl.js";
import { useRouter } from "vue-router";

//Note Next TODO
/*
Products now i can fetch, next is that planning to edit it so i need to 
make some planning first before i do that.

Product Fetch Task Day: 1 - Finished
*/

const router = useRouter();

const productFetchs = ref([]);
onMounted(async () => {
  try {
    const { data } = await productPost.get("/products");
    productFetchs.value = data;
  } catch (error) {
    console.log("Error Has Occured" + error);
  }
});

//Btn that go in the edit product

const editProduct = (id) => {
  router.push(`/edit-product/${id}`);
};
</script>

<template>
  <main>
    <div>
      <!--Search Bar-->
      <form class="flex justify-between items-center p-2">
        <div class="flex gap-2 items-center">
          <input
            class="border rounded-full p-1.5 w-80"
            type="text"
            placeholder="Search Products..."
          />
          <button
            class="bg-midOrange text-white p-1.5 w-30 rounded-full cursor-pointer font-semibold"
          >
            Search
          </button>
        </div>
        <div class="flex items-center gap-3">
          <p class="font-semibold">Sort by:</p>
          <select class="border rounded-md p-1.5 w-40 cursor-pointer">
            <option value="">Newest</option>
            <option value="">Out Of Stock</option>
          </select>
        </div>
      </form>
    </div>
  </main>
  <hr />

  <!--Product Cards-->
  <main class="font-inter p-5">
    <div class="grid grid-cols-4 gap-5 place-items-center">
      <div class="flex gap-2 items-center" v-if="productFetchs.length === 0">
        <div class="border-2 rounded-full p-2 w-10 animate-spin"></div>
        <p>No Products Yet</p>
      </div>
      <div
        v-for="product in productFetchs"
        :key="product.product_id"
        class="bg-gray w-fit rounded-xl text-white flex flex-col gap-1"
      >
        <img
          class="w-70 p-2 rounded-xl"
          :src="`/api/products/${product.product_id}/image`"
          :alt="product.product_name"
        />
        <div class="p-2">
          <b class="text-[18px]">Product Name: {{ product.product_name }}</b>
          <p class="text-[11px]">Category: {{ product.product_category }}</p>
          <b>₱{{ product.product_price }}</b>
          <p class="text-[12px]">Stock: {{ product.product_stock }}</p>
        </div>
        <div class="p-2 flex items-center justify-around">
          <button
            class="border w-40 p-1.5 rounded-md cursor-pointer"
            @click="editProduct(product.product_id)"
          >
            Edit
          </button>
          <button class="border p-1.5 rounded-md cursor-pointer">
            <Ellipsis />
          </button>
        </div>
      </div>
    </div>
  </main>
</template>
