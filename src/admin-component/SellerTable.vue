<script setup>
import { ref } from "vue";

/*
PS: The table in the tamplate is only a placeholder, the data in the table can be change 
if the backend and database will be implemented
*/
</script>

<template>
  <main class="font-inter p-2">
    <div class="p-2">
      <table class="border border-collapse table-auto w-250">
        <thead>
          <tr class="border-b">
            <th class="text-left p-2">Seller ID</th>
            <th class="text-left p-2">Seller Name</th>
            <th class="text-left p-2">Seller Email</th>
            <th class="text-left p-2">Seller Business</th>
            <th class="text-left p-2">Seller No.</th>
          </tr>
        </thead>
        <tbody class="">
          <tr class="border-b">
            <td class="text-left p-2">1</td>
            <td class="text-left p-2">Andrei</td>
            <td class="text-left p-2">exampleemail@gmail.com</td>
            <td class="text-left p-2">Automotive</td>
            <td class="text-left p-2">0921236547892</td>
          </tr>
        </tbody>
      </table>
    </div>
  </main>
</template>
