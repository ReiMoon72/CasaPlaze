<script setup>
import { Send } from "@lucide/vue";
import { ref } from "vue";
</script>

<template>
  <form class="font-inter p-2">
    <div class="shadow-2xl rounded-md p-8 md:w-150">
      <div class="flex flex-col gap-[3px]">
        <b class="text-3xl">Send Us a Message</b>
        <p class="text-[13px]">
          Fill out the form below and we'll get back to you shortly
        </p>
      </div>
      <div class="grid grid-col-1 md:grid-cols-2 gap-y-[20px] gap-x-[20px]">
        <div class="flex flex-col justify-start items-start">
          <label>Full Name Name <span class="text-red-600">*</span></label>
          <input
            class="border-[1.5px] p-2 rounded-md border-gray-700"
            type="text"
            placeholder="Your Name"
            required
          />
        </div>
        <!--Email-->
        <div class="flex flex-col justify-start items-start">
          <label>Email Address <span class="text-red-600">*</span></label>
          <input
            class="border-[1.5px] p-2 rounded-md border-gray-700"
            type="email"
            placeholder="youremail@gmail.com"
            required
          />
        </div>
        <!--Subject-->
        <div class="flex flex-col justify-start items-start">
          <label>Email Address <span class="text-red-600">*</span></label>
          <input
            class="border-[1.5px] p-2 rounded-md border-gray-700"
            type="email"
            placeholder="What Subject"
            required
          />
        </div>
        <!--Order Number-->
        <div class="flex flex-col justify-start items-start">
          <label>Order Number (optional)</label>
          <input
            class="border-[1.5px] p-2 rounded-md border-gray-700"
            type="email"
            placeholder="if applicalbe"
            required
          />
        </div>
      </div>
      <div class="flex flex-col gap-3 py-2">
        <div class="flex flex-col justify-start items-start">
          <label>Message <span class="text-red-600">*</span></label>
          <textarea
            class="border-[1px] rounded-md md:w-[520px] w-[305px] h-[100px]"
          ></textarea>
        </div>
        <!--Button-->
        <div>
          <button
            class="bg-midOrange rounded-full w-50 flex text-white font-bold gap-3 items-center p-2.5 cursor-pointer"
          >
            <Send />Send Message
          </button>
        </div>
      </div>
    </div>
  </form>
</template>
