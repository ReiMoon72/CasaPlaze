<script setup>
import { ref } from "vue";
</script>

<template>
  <main class="font-inter p-2">
    <div>
      <!--Navigation Part-->
      <div class="bg-gray w-60 text-white rounded-md">
        <div class="flex flex-col items-start gap-[10px] p-2">
          <div>
            <b class="text-[20px]">Product Categories</b>
          </div>
          <button>All Categories</button>
          <button>Clothes & Fashion</button>
          <button>Home Appliances</button>
          <button>Automotive</button>
          <button>Pet Supplies</button>
          <button>Toys & Hobbies</button>
          <button>Accessories</button>
          <button>Foods & Fruits</button>
          <button>Sports & Items</button>
          <button>Books & School Supplies</button>
        </div>
      </div>
    </div>
  </main>
</template>
