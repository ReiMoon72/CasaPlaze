<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

const categoryProduct = ref("");
const productName = ref("");
const productDescription = ref("");

function productPricing() {
  router.push("/pricing");

  localStorage.setItem("categoryProduct", categoryProduct.value);
  localStorage.setItem("productName", productName.value);
  localStorage.setItem("productDescription", productDescription.value);
}
</script>

<template>
  <main class="font-inter shadow-2xl p-10 w-200">
    <form class="">
      <div class="p-2 flex flex-col gap-2">
        <!--Form-->
        <div class="flex flex-col gap-2">
          <!--Product Name-->
          <div class="flex flex-col">
            <label>Product Name <span class="text-red-600">*</span></label>
            <input
              class="border-2 p-[5px] rounded-md"
              v-model="productName"
              type="text"
              placeholder="Enter Product Name"
            />
          </div>
          <!--Product Name-->
          <div class="flex flex-col">
            <label>Product Category <span class="text-red-600">*</span></label>
            <select
              class="border-2 p-[5px] rounded-md"
              v-model="categoryProduct"
            >
              <option value="">Select Category</option>
              <option value="Electronics">Electronics</option>
              <option value="Appliances">Appliances</option>
              <option value="Clothes">Clothes</option>
              <option value="Sports">Sports</option>
              <option value="Toys & Games">Toys & Games</option>
              <option value="Automotive">Automotive</option>
              <option value="Medicine">Medicine</option>
              <option value="Accessories">Accessories</option>
              <option value="Foods & Fruits">Foods & Fruits</option>
              <option value="School Supplies">School Supplies</option>
              <option value="Shoes & Bags">Shoes & Bags</option>
              <option value="Pet Supplies">Pet Supplies</option>
            </select>
          </div>
          <!--Product Description-->
          <div class="flex flex-col">
            <label>Product Description</label>
            <textarea
              v-model="productDescription"
              class="border-2 h-30 rounded-md p-[5px] field-sizing-content"
              placeholder="Describe What you product..."
            ></textarea>
          </div>
        </div>
      </div>
    </form>
    <div class="p-2">
      <button
        class="bg-navy text-white p-1.5 w-30 rounded-md cursor-pointer"
        @click="productPricing"
      >
        Next ->
      </button>
    </div>
  </main>
</template>
