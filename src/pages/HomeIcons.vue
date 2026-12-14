<script setup>
import { ShieldKeyhole, Truck, Award } from "@lucide/vue";
</script>

<template>
  <main class="font-inter p-5">
    <div
      class="flex md:gap-12 md:items-center md:flex-row flex-col items-start gap-6 flex-wrap"
    >
      <div class="flex items-center gap-2">
        <ShieldKeyhole size="30" />
        <div>
          <b>Secure Payments</b>
          <p class="text-[12px]">100% Secure Transaction</p>
        </div>
      </div>
      <div class="flex items-center gap-2">
        <Truck size="30" />
        <div>
          <b>Fast Delivery</b>
          <p class="text-[12px]">Only in Casa Delivery</p>
        </div>
      </div>
      <div class="flex items-center gap-2">
        <Award size="30" />
        <div>
          <b>Trusted Seller</b>
          <p class="text-[12px]">Quality Product You Can Trust</p>
        </div>
      </div>
    </div>
  </main>
</template>
