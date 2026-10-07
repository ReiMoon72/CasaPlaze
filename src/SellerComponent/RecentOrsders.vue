<script setup>
import { ref } from "vue";
</script>

<template>
  <main class="font-inter p-2 bg-gray text-white w-[700px] rounded-md">
    <div>
      <!--Header-->
      <div class="flex justify-between items-center">
        <b>Recent Orders</b>
        <button class="cursor-pointer text-midOrange">View All -></button>
      </div>
      <!--Tables-->
      <table class="border border-collapse rounded-lg">
        <thead>
          <tr class=" p-2">
            <th>Order ID</th>
            <th>Name</th>
            <th>Status</th>
            <th>Items</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
            <tr>
                <td>#345324</td>
                <td>dsf</td>
                <td>Pending</td>
                <td>1</td>
                <td>May 19, 2026</td>
            </tr>
        </tbody>
      </table>
    </div>
  </main>
</template>
