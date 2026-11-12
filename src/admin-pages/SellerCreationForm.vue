<script setup>
import { ref } from "vue";
import CreateSellerFormNavigation from "../admin-component/CreateSellerFormNavigation.vue";

const sellerCategory = ref("");
const sellerName = ref("");
const businessName = ref("");
const sellerEmail = ref("");
const sellerPhoneNumber = ref("");
const NumberReference = Math.floor(100000 + Math.random() * 900000);
const sellerPassword = ref(NumberReference);
console.log(NumberReference);
const showPassword = ref(false);
</script>

<template>
  <CreateSellerFormNavigation />

  <form class="font-inter p-10 flex flex-col gap-2" @submit.prevent>
    <header class="font-inter">
      <div>
        <b class="text-3xl">Seller Creator</b>
        <p class="text-[12px]">
          This page dedicated to admins to create sellers account
        </p>
      </div>
    </header>
    <div class="flex flex-col gap-3">
      <div class="flex flex-col">
        <label>Seller Name</label>
        <input class="p-1.5 border rounded" v-model="sellerName" type="text" />
      </div>
      <div class="flex flex-col gap-2">
        <label>Seller Password</label>
        <input
          class="p-1.5 border rounded"
          :type="showPassword ? 'text' : 'password'"
          v-model="sellerPassword"
          type="password"
        />
        <button
          class="text-left p-1 cursor-pointer w-fit"
          @click="showPassword = !showPassword"
        >
          {{ showPassword ? "Hide" : "Show" }}
        </button>
      </div>
      <div class="flex flex-col">
        <label>Seller Business Name</label>
        <input
          class="p-1.5 border rounded"
          type="text"
          v-model="businessName"
          placeholder="Ex.Alehandro Handy"
        />
      </div>
      <div class="flex flex-col">
        <label>Seller Business</label>
        <select class="border-2 p-[5px] rounded-md" v-model="sellerCategory">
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
        <label>Seller Email</label>
        <input
          class="p-1.5 border rounded"
          type="email"
          v-model="sellerEmail"
          placeholder="Ex.exampleemail@gmail.com"
        />
      </div>
      <div class="flex flex-col">
        <label>Seller PhoneNumber</label>
        <input
          class="p-1.5 border rounded"
          type="number"
          v-model="sellerPhoneNumber"
          placeholder="Ex.093457896345"
        />
      </div>
      <div>
        <button class="bg-navy w-full p-1.5 rounded text-white cursor-pointer">
          Create Seller
        </button>
      </div>
    </div>
  </form>
</template>
