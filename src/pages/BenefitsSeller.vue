<script setup>
import {
  Eye,
  Users,
  Package,
  Headset,
  ShieldCheck,
  Presentation,
} from "@lucide/vue";
import { ref } from "vue";
</script>
<template>
  <main class="font-inter p-2">
    <div class="flex justify-around items-center flex-col md:flex-row flex-wrap">
      <div>
        <b class="text-midOrange">YOUR SUCCESS MATTERS</b>
        <div class="bg-midOrange w-10 h-[3px]"></div>
        <b class="text-4xl">Benefits for Sellers</b>
        <p class="text-[13px]">
          We're committed to helping you succeed. <br />
          Here are just some of the benefits you'll get <br />
          as a CasaPlaze Seller.
        </p>
      </div>
      <!--Container-->
      <div class="grid md:grid-cols-3 grid-rows-1 gap-5 p-2 grid-cols-1">
        <!--First Container-->
        <div
          class="flex flex-col items-start gap-[5px] shadow-md w-[255px] p-5 rounded-md"
        >
          <Eye
            color="#fe7f2d"
            class="bg-orange-200 p-2 rounded-full"
            size="50"
          />
          <b>More Production Visibility</b>
          <p>
            Get discovered by a wider <br />
            audience of shoppers.
          </p>
        </div>
        <!--Second Container-->
        <div
          class="flex flex-col items-start gap-[5px] shadow-md w-[255px] p-5 rounded-md"
        >
          <Presentation
            color="#fe7f2d"
            class="bg-orange-200 p-2 rounded-full"
            size="50"
          />
          <b>Seller Dashboard</b>
          <p>
            Track your sales, manage <br />
            your store and store insights <br />
            real time.
          </p>
        </div>
        <!--Third Container-->
        <div
          class="flex flex-col items-start gap-[5px] shadow-md w-[255px] p-5 rounded-md"
        >
          <Package
            color="#fe7f2d"
            class="bg-orange-200 p-2 rounded-full"
            size="50"
          />
          <b>More Production Visibility</b>
          <p>
            Easy handle orders, <br />
            shipping, and customer updates.
          </p>
        </div>
        <!--Fourth Container-->
        <div
          class="flex flex-col items-start gap-[5px] shadow-md w-[255px] p-5 rounded-md"
        >
          <Users
            color="#fe7f2d"
            class="bg-orange-200 p-2 rounded-full"
            size="50"
          />
          <b>Customer Reach</b>
          <p>
            Connect with loyal and <br />
            new customers inside of the <br />
            subdivision.
          </p>
        </div>
        <!--Fifth Container-->
        <div
          class="flex flex-col items-start gap-[5px] shadow-md w-[255px] p-5 rounded-md"
        >
          <ShieldCheck
            color="#fe7f2d"
            class="bg-orange-200 p-2 rounded-full"
            size="50"
          />
          <b>Secure Transaction</b>
          <p>
            Enjoy safe and reliable <br />
            payment processing.
          </p>
        </div>
        <!--Sixth Container-->
        <div
          class="flex flex-col items-start gap-[5px] shadow-md w-[255px] p-5 rounded-md"
        >
          <Headset
            color="#fe7f2d"
            class="bg-orange-200 p-2 rounded-full"
            size="50"
          />
          <b>Seller Support</b>
          <p>
            Our team here to help <br />
            your every step of the way.
          </p>
        </div>
      </div>
    </div>
  </main>
</template>
