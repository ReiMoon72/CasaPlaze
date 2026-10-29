<script setup>
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

const productsNames = ref("");
const descriptionProduct = ref("");
const editProductCategory = ref("");
const editPrice = ref("");
const editStock = ref("");

const cancelEditProduct = () => {
  router.push("/products");
};
</script>

<template>
  <form class="font-inter p-2">
    <div class="flex flex-col gap-2 w-100">
      <div class="flex flex-col">
        <label>Product Name: </label>
        <input
          v-model="productsNames"
          class="border p-1.5 rounded-md"
          type="text"
          placeholder="ex. Washing Distergent"
        />
      </div>
      <div class="flex flex-col">
        <label>Product Description</label>
        <textarea
          v-model="descriptionProduct"
          class="border-2 h-30 rounded-md p-[5px] field-sizing-content"
          placeholder="Describe What you product..."
        ></textarea>
      </div>
      <div class="flex flex-col">
        <label>Product Category <span class="text-red-600">*</span></label>
        <select
          class="border-2 p-[5px] rounded-md"
          v-model="editProductCategory"
        >
          <option>Select Category</option>
          <option value="Electronics">Electronics</option>
          <option value="Appliances">Appliances</option>
          <option value="Clothes">Clothes</option>
          <option value="Sports">Sports</option>
          <option value="Toys & Games">Toys & Games</option>
          <option value="Automotive">Automotive</option>
          <option value="Medicine">Medicine</option>
          <option value="School Supplies">School Supplies</option>
          <option value="Shoes & Bags">Shoes & Bags</option>
          <option value="Pet Supplies">Pet Supplies</option>
        </select>
      </div>
      <div class="flex flex-col">
        <label>Price<span class="text-red-600">*</span></label>
        <input
          class="border-2 rounded-md p-[3px]"
          v-model="editPrice"
          type="number"
        />
      </div>
      <div class="flex flex-col">
        <label>Stock<span class="text-red-600">*</span></label>
        <input
          class="border-2 rounded-md p-[3px]"
          v-model="editStock"
          type="number"
        />
      </div>
      <!--For Buttons-->
      <div class="flex justify-between items-center">
        <button
          class="w-40 bg-midOrange p-2 text-white rounded-md cursor-pointer"
          @click="cancelEditProduct"
        >
          Cancel Edit
        </button>
        <button class="w-40 bg-navy p-2 text-white rounded-md cursor-pointer">
          Edit Product
        </button>
      </div>
    </div>
  </form>
</template>
