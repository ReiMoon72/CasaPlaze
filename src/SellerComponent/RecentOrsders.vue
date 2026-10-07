<script setup>
import { ref } from "vue";
</script>

<template>
  <main class="font-inter p-2 w-[700px]">
    <div class="p-2 flex flex-col bg-gray rounded-md text-white">
      <!--Header-->
      <div class="flex justify-between items-center">
        <b>Recent Orders</b>
        <button class="cursor-pointer text-midOrange">View All -></button>
      </div>
      <!--Tables-->
      <div class="p-2">
        <table class="border border-collapse table-auto">
          <thead>
            <tr class="border-b">
              <th class="text-left p-2">Order ID</th>
              <th class="text-left p-2">Name</th>
              <th class="text-left p-2">Status</th>
              <th class="text-left p-2">Items</th>
              <th class="text-left p-2">Date</th>
            </tr>
          </thead>
          <tbody>
            <tr class="border-b">
              <td class="text-left p-2">#345324</td>
              <td class="text-left p-2">dsf</td>
              <td class="text-left p-2">Pending</td>
              <td class="text-left p-2">1</td>
              <td class="text-left p-2">May 19, 2026</td>
            </tr>
            <tr>
              <td class="text-left p-2">#345324</td>
              <td class="text-left p-2">dsf</td>
              <td class="text-left p-2">Pending</td>
              <td class="text-left p-2">1</td>
              <td class="text-left p-2">May 19, 2026</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </main>
</template>
