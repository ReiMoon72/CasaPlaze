<script setup>
import { Mail, PhoneCall, MapPin } from "@lucide/vue";
import { ref } from "vue";
</script>

<template>
  <main class="font-inter p-2">
    <div class="flex flex-col gap-[14px]">
      <div class="flex flex-col gap-[3px]">
        <b class="text-midOrange">REACH US</b>
        <div class="bg-midOrange w-10 h-[3px]"></div>
        <b class="text-4xl"
          >We're Here <br />
          for You
        </b>
        <p class="text-[12px]">
          Feel free to reach out through any of the channels <br />
          below. We'll get back to you as soon as possible.
        </p>
      </div>
      <div class="flex flex-col gap-[10px]">
        <!--Email-->
        <div class="flex items-center gap-[10px]">
          <Mail
            class="bg-orange-200 rounded-full p-[8px]"
            size="45"
            color="#fe7f2d"
          />
          <div>
            <b>Email</b>
            <p class="text-[14px]">supportfakeemailthis@gmail.com</p>
          </div>
        </div>
        <!--Phone-->
        <div class="flex items-center gap-[10px]">
          <PhoneCall
            class="bg-orange-200 rounded-full p-[8px]"
            size="45"
            color="#fe7f2d"
          />
          <div>
            <b>Phone</b>
            <p class="text-[14px]">+63 586 098 5461</p>
            <p class="text-[14px] text-gray-500">
              Mon - Friday 9:00 AM - 6:00 PM
            </p>
          </div>
        </div>
        <!--Location-->
        <div class="flex items-center gap-[10px]">
          <MapPin
            class="bg-orange-200 rounded-full p-[8px]"
            size="45"
            color="#fe7f2d"
          />
          <div>
            <b>Location</b>
            <p class="text-[14px]">CasaPlaze Marketplaces</p>
            <p class="text-[14px] text-gray-500">
              Calamba, Laguna, Philippines
            </p>
          </div>
        </div>
      </div>
    </div>
  </main>
</template>
