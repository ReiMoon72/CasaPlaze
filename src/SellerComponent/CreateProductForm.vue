<script setup>
import { SquareText, Tag, Truck, Settings } from "@lucide/vue";
import { ref } from "vue";
</script>

<template>
  <form class="font-inter shadow-2xl p-10 w-200">
    <div class="p-2 flex flex-col gap-2">
      <!--Navigation-->
      <div class="text-[17px] flex justify-between items-center">
        <p class="flex items-center gap-2 underline underline-offset-8 text-midOrange font-bold"><SquareText /> Basic Informatio</p>
        <p class="flex items-center gap-2"><Tag /> Pricing Stock</p>
        <p class="flex items-center gap-2"><Truck /> Shopping</p>
        <p class="flex items-center gap-2"><Settings /> Additional Settings</p>
      </div>
      <hr />
      <!--Form-->
      <div class="flex flex-col gap-2">
        <!--Product Name-->
        <div class="flex flex-col">
          <label>Product Name <span class="text-red-600">*</span></label>
          <input
            class="border-2 p-[5px] rounded-md"
            type="text"
            placeholder="Enter Product Name"
          />
        </div>
        <!--Product Name-->
        <div class="flex flex-col">
          <label>Product Category <span class="text-red-600">*</span></label>
          <select class="border-2 p-[5px] rounded-md">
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
        <!--Product Description-->
        <div class="flex flex-col">
          <label>Product Description</label>
          <textarea
            class="border-2 h-20 rounded-md p-[5px]"
            placeholder="Describe What you product..."
          ></textarea>
        </div>
      </div>
    </div>
  </form>
</template>
