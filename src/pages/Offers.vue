<script setup>
import { Medal, ShieldCheck, Package, Headset } from "@lucide/vue";
import { ref } from "vue";
</script>

<template>
  <main class="font-inter p-2">
    <!--Parent Div-->
    <div class="flex justify-between md:items-center p-2 md:flex-row flex-col items-start gap-2">
      <!--First Offer-->
      <div class="flex items-center gap-3">
        <Medal size="35" />
        <div>
          <p class="font-semibold">Best Price Guaranteed</p>
          <p class="text-[13px]">
            We offer the lowest prices <br />
            on quality products.
          </p>
        </div>
      </div>
      <!--Second Offer-->
      <div class="flex items-center gap-3">
        <ShieldCheck size="35" />
        <div>
          <p class="font-semibold">Secure Payments</p>
          <p class="text-[13px]">
            100% safe and secure <br />
            all of transaction.
          </p>
        </div>
      </div>
      <!--Third Offer-->
      <div class="flex items-center gap-3">
        <Package size="35" />
        <div>
          <p class="font-semibold">Easy Returns</p>
          <p class="text-[13px]">
            Hassle-free returns <br />
            within 7 days.
          </p>
        </div>
      </div>
      <!--Fourth Offer-->
      <div class="flex items-center gap-3">
        <Headset size="35" />
        <div>
          <p class="font-semibold">Best Customer Support</p>
          <p class="text-[13px]">
            We'll help you <br />
            in everything.
          </p>
        </div>
      </div>
    </div>
  </main>
</template>
