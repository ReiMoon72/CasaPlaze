<script setup>
import { ref, onMounted } from "vue";
import { fetchSellerAccount } from "../services/ApiUrl.js";

const sellersAccount = ref([]);

onMounted(async () => {
  try {
    const { data } = await fetchSellerAccount.get("/seller-pages");
    sellersAccount.value = data;
  } catch (error) {
    console.log("Error Has Occured" + error);
  }
});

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
            <th class="text-left p-2">Seller Category</th>
            <th class="text-left p-2">Seller No.</th>
          </tr>
        </thead>
        <tbody class="">
          <tr
            class="border-b"
            v-for="sellerAcc in sellersAccount"
            :key="sellerAcc.seller_id"
          >
            <td class="text-left p-2">{{ sellerAcc.seller_id }}</td>
            <td class="text-left p-2">{{ sellerAcc.seller_name }}</td>
            <td class="text-left p-2">{{ sellerAcc.seller_email }}</td>
            <td class="text-left p-2">{{ sellerAcc.business }}</td>
            <td class="text-left p-2">{{ sellerAcc.store_category }}</td>
            <td class="text-left p-2">{{ sellerAcc.seller_number }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </main>
</template>
