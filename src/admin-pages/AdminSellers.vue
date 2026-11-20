<script setup>
import { ref } from "vue";
import CreateSellerBanner from "../admin-component/CreateSellerBanner.vue";
import SellerTable from "../admin-component/SellerTable.vue";
import SellerAdminApplication from "../admin-component/SellerAdminApplication.vue";
import SellerApplicantTable from "../admin-component/SellerApplicantTable.vue";
</script>

<template>
  <header class="font-inter p-5">
    <div>
      <b class="text-3xl">Create Seller</b>
      <p class="text-[13px]">
        Create Sellers Account, to make more profits, and create more products.
      </p>
    </div>
  </header>

  <main>
    <CreateSellerBanner />
  </main>

  <main>
    <SellerTable />
  </main>

  <main>
    <SellerAdminApplication />
  </main>

  <main>
    <SellerApplicantTable />
  </main>
</template>
