<script setup>
import {
  Users,
  ShieldCheck,
  ChartNoAxesCombinedIcon,
  Headset,
} from "@lucide/vue";
import { ref } from "vue";
</script>

<template>
  <main class="font-inter p-10">
    <div>
      <div class="flex flex-col gap-[2px]">
        <b class="text-midOrange">WHY SELL WITH US?</b>
        <b class="text-4xl"
          >More Exposure. <br />
          More Sales.
        </b>
      </div>
      <!--The Reasons-->
      <div class="py-3 flex flex-col gap-[20px]">
        <!--First Reason-->
        <div class="flex items-center gap-[5px]">
          <Users
            class="bg-orange-200 w-16 h-16 rounded-full p-3"
            size="50"
            color="#fe7f2d"
          />
          <div>
            <b class="text-[15px]">Reach More Customers</b>
            <p class="text-[13px]">
              Get your products in front of thousands <br />
              of active shoppers.
            </p>
          </div>
        </div>
        <!--Second Reason-->
        <div class="flex items-center gap-[5px]">
          <ShieldCheck
            class="bg-orange-200 w-16 h-16 rounded-full p-3"
            size="50"
            color="#fe7f2d"
          />
          <div>
            <b class="text-[15px]">Safe and Secure</b>
            <p class="text-[13px]">
              We provide a secure platform for<br />
              both buyer and sellers.
            </p>
          </div>
        </div>
        <!--Third Reason-->
        <div class="flex items-center gap-[5px]">
          <ChartNoAxesCombinedIcon
            class="bg-orange-200 w-16 h-16 rounded-full p-3"
            size="50"
            color="#fe7f2d"
          />
          <div>
            <b class="text-[15px]">Grow Your Business</b>
            <p class="text-[13px]">
              Expand your brand and increase <br />
              your sales with ease.
            </p>
          </div>
        </div>
        <!--Forth Reason-->
        <div class="flex items-center gap-[5px]">
          <Headset
            class="bg-orange-200 w-16 h-16 rounded-full p-3"
            size="50"
            color="#fe7f2d"
          />
          <div>
            <b class="text-[15px]">Dedicated Support</b>
            <p class="text-[13px]">
              Our team is here to help you <br />
              at every step.
            </p>
          </div>
        </div>
      </div>
    </div>
  </main>
</template>
