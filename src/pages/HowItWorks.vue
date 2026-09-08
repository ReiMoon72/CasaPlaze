<script setup>
import { FileText, Search, BadgeCheck, Store } from "@lucide/vue";
import { ref } from "vue";
</script>

<template>
  <main class="font-inter p-2">
    <div class="flex justify-around items-center p-8 flex-col gap-2 md:flex-row">
      <div class="flex flex-col gap-2">
        <b class="text-midOrange">SIMPLE STEPS</b>
        <div class="bg-midOrange w-10 h-[3px]"></div>
        <b class="text-4xl">How It Works</b>
        <p class="text-[12.5px]">
          Getting started is easy. Just follow <br />
          these simple steps and be part <br />
          of our growing marketplace.
        </p>
      </div>
      <!--Block Of Containers-->
      <div class="grid md:grid-cols-2 grid-rows-1 grid-cols-1  gap-x-30 gap-y-5">
        <!--First Container-->
        <div
          class="w-43 p-3 flex flex-col text-center items-center rounded-md shadow-md h-53"
        >
          <p
            class="bg-midOrange w-7 h-7 text-center flex p-1 items-center justify-center mr-auto text-white rounded-full"
          >
            1
          </p>
          <div class="flex flex-col gap-[3px] items-center">
            <FileText
              color="#fe7f2d"
              size="55"
              class="bg-orange-200 p-2.5 rounded-full"
            />
            <b>Apply</b>
            <p class="text-gray-500 text-[13px]">
              Fill out the seller <br />
              application form with <br />
              your business details.
            </p>
          </div>
        </div>
        <!--Second Container-->
        <div
          class="w-43 p-3 flex flex-col text-center items-center rounded-md shadow-md h-53"
        >
          <p
            class="bg-midOrange w-7 h-7 text-center flex p-1 items-center justify-center mr-auto text-white rounded-full"
          >
            2
          </p>
          <div class="flex flex-col gap-[3px] items-center">
            <Search
              color="#fe7f2d"
              size="55"
              class="bg-orange-200 p-2.5 rounded-full"
            />
            <b>Get Reviewed</b>
            <p class="text-gray-500 text-[13px]">
              Our team will review <br />
              your application and <br />
              vefiry your information.
            </p>
          </div>
        </div>
        <!--Third Container-->
        <div
          class="w-43 p-3 flex flex-col text-center items-center rounded-md shadow-md h-53"
        >
          <p
            class="bg-midOrange w-7 h-7 text-center flex p-1 items-center justify-center mr-auto text-white rounded-full"
          >
            3
          </p>
          <div class="flex flex-col gap-[3px] items-center">
            <BadgeCheck
              color="#fe7f2d"
              size="55"
              class="bg-orange-200 p-2.5 rounded-full"
            />
            <b>Get Approved</b>
            <p class="text-gray-500 text-[13px]">
              Once approved <br />
              you'll received a <br />
              confirmation email.
            </p>
          </div>
        </div>
        <!--Fourth Container-->
        <div
          class="w-43 p-3 flex flex-col text-center items-center rounded-md shadow-md h-53"
        >
          <p
            class="bg-midOrange w-7 h-7 text-center flex p-1 items-center justify-center mr-auto text-white rounded-full"
          >
            4
          </p>
          <div class="flex flex-col gap-[3px] items-center">
            <Store
              color="#fe7f2d"
              size="55"
              class="bg-orange-200 p-2.5 rounded-full"
            />
            <b>Start Selling</b>
            <p class="text-gray-500 text-[13px]">
              Set up your store, <br />
              list your products, and <br />
              start reaching customers!
            </p>
          </div>
        </div>
      </div>
    </div>
  </main>
</template>
