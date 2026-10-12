<script setup>
import { ref } from "vue";
import AutomotiveProduct from "../assets/img/Automotive.jpg";
</script>

<template>
  <main class="font-inter p-5">
    <table class="border border-collapse table-auto w-200">
      <thead>
        <tr class="border-b">
          <th class="text-left p-2">Product</th>
          <th class="text-left p-2">Price</th>
          <th class="text-left p-2">Stock</th>
          <th class="text-left p-2">Sells</th>
        </tr>
      </thead>
      <tbody>
        <tr class="border-b">
          <td class="text-left p-2 flex items-center gap-2">
            <img class="w-10" :src="AutomotiveProduct" alt="" />Hoodie
          </td>
          <td class="text-left p-2">400</td>
          <td class="text-left p-2">12</td>
          <td class="text-left p-2">10</td>
        </tr>
      </tbody>
    </table>
  </main>
</template>
