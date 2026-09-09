<script setup>
import {
  ChartNoAxesCombinedIcon,
  Headset,
  ShieldCheck,
  Users,
} from "@lucide/vue";
import { ref } from "vue";
</script>

<template>
  <main class="font-inter p-2">
    <div class="flex flex-col p-10 gap-3">
      <div class="flex flex-col gap-[5px]">
        <b class="text-2xl">Why Sell With Us?</b>
        <p class="text-[12px]">
          We provide the tools, support, and platform <br />
          so you can focus on what you do best, <br />
          creating your product and selling great product.
        </p>
      </div>
      <!--Icon Containers-->
      <div class="flex flex-col gap-7">
        <!--First Container-->
        <div class="flex items-center gap-[10px]">
          <Users
            color="#fe7f2d"
            class="bg-orange-200 p-3 rounded-full"
            size="50"
          />
          <div class="flex flex-col gap-[2px]">
            <b class="text-[13px]">Reach More Customers</b>
            <p class="text-[11px]">
              Get your products front of thousands <br />
              of active customers.
            </p>
          </div>
        </div>
        <!--Second Container-->
        <div class="flex items-center gap-[10px]">
          <ShieldCheck
            color="#fe7f2d"
            class="bg-orange-200 p-3 rounded-full"
            size="50"
          />
          <div class="flex flex-col gap-[2px]">
            <b class="text-[13px]">Safe & Secure</b>
            <p class="text-[11px]">
              We provide a secure platform for <br />
              both buyer and sellerss.
            </p>
          </div>
        </div>
        <!--Third Container-->
        <div class="flex items-center gap-[10px]">
          <ChartNoAxesCombinedIcon
            color="#fe7f2d"
            class="bg-orange-200 p-3 rounded-full"
            size="50"
          />
          <div class="flex flex-col gap-[2px]">
            <b class="text-[13px]">Growth Your Business</b>
            <p class="text-[12px]">
              Expand your brand and increase <br />
              your sales with a ease.
            </p>
          </div>
        </div>
        <!--Fourth Container-->
        <div class="flex items-center gap-[10px]">
          <Headset
            color="#fe7f2d"
            class="bg-orange-200 p-3 rounded-full"
            size="50"
          />
          <div class="flex flex-col gap-[2px]">
            <b class="text-[13px]">Growth Your Business</b>
            <p class="text-[11px]">
              Our team is here to help you <br />
              at every step.
            </p>
          </div>
        </div>
      </div>
    </div>
  </main>
</template>
