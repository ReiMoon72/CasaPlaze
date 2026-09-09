<script setup>
import { Users, ChartNoAxesCombinedIcon, Settings, Shield } from "@lucide/vue";
import { ref } from "vue";
</script>

<template>
  <main class="font-inter p-2">
    <div
      class="flex justify-around items-center p-8 flex-col gap-3 md:flex-row"
    >
      <div class="flex flex-col gap-2">
        <b class="text-midOrange">WHY SELL WITH US</b>
        <div class="bg-midOrange w-10 h-[3px]"></div>
        <b class="text-4xl"
          >More Exposure. <br />
          More Sales.
        </b>
        <p class="text-[12.5px]">
          We provide the tools, support, and platform <br />
          so you can focus on what you can do <br />
          and creating the best selling product.
        </p>
      </div>
      <!--For the container-->
      <div class="grid md:grid-cols-2 grid-rows-1 grid-cols-1 gap-x-30 gap-y-5">
        <!--First Reason-->
        <div
          class="flex flex-col items-start p-3 gap-[5px] shadow-md rounded-md"
        >
          <Users
            color="#fe7f2d"
            class="bg-orange-200 w-12 h-12 p-2 rounded-full"
          />
          <div>
            <b>Reach More Customers</b>
            <p class="text-[12px]">
              Get your products in front of <br />
              hundread of active shoppers.
            </p>
          </div>
        </div>
        <!--Second Reason-->
        <div
          class="flex flex-col items-start p-3 gap-[5px] shadow-md rounded-md"
        >
          <ChartNoAxesCombinedIcon
            color="#fe7f2d"
            class="bg-orange-200 w-12 h-12 p-2 rounded-full"
          />
          <div>
            <b>Growth Your Business</b>
            <p class="text-[12px]">
              Expand your brand and <br />
              increase your sales with ease.
            </p>
          </div>
        </div>
        <!--Third Reason-->
        <div
          class="flex flex-col items-start p-3 gap-[5px] shadow-md rounded-md"
        >
          <Settings
            color="#fe7f2d"
            class="bg-orange-200 w-12 h-12 p-2 rounded-full"
          />
          <div>
            <b>Easy Store Management</b>
            <p class="text-[12px]">
              Manage your shop, products, <br />
              and orders all in one place.
            </p>
          </div>
        </div>
        <!--Fourth Reason-->
        <div
          class="flex flex-col items-start p-3 gap-[5px] shadow-md rounded-md"
        >
          <Shield
            color="#fe7f2d"
            class="bg-orange-200 w-12 h-12 p-2 rounded-full"
          />
          <div>
            <b>Trusted Market</b>
            <p class="text-[12px]">
              We value safe and fair <br />
              transaction for everyone.
            </p>
          </div>
        </div>
      </div>
    </div>
  </main>
</template>
