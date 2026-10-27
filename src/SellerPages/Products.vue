<script setup>
import { Container, Plus } from "@lucide/vue";
import { onMounted, ref } from "vue";
import ProductCardSearch from "../SellerComponent/ProductCardSearch.vue";
import { useRouter } from "vue-router";

const router = useRouter();

const createProduct = () => {
  router.push("/product-form");
};
</script>

<template>
  <main class="font-inter p-2">
    <div class="flex items-center justify-between p-5">
      <div class="flex items-center gap-4">
        <Container size="50" color="orange" />
        <div>
          <b class="text-3xl">My Products</b>
          <p class="text-[11px]">
            Manage your products, update details, and keep your store in flow
          </p>
        </div>
      </div>
      <!--Button-->
      <div>
        <button
          @click="createProduct"
          class="flex gap-2 bg-midOrange text-white p-1.5 rounded-md cursor-pointer"
        >
          <Plus />Add New Product
        </button>
      </div>
    </div>
  </main>

  <main>
    <hr />
    <ProductCardSearch />
  </main>
</template>
