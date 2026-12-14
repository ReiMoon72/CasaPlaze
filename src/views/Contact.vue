<script setup>
import { ref } from "vue";
import ContactImage from "../assets/img/Contact_Background.png";
import ContactReach from "../pages/ContactReach.vue";
import ContactForm from "../pages/ContactForm.vue";
</script>

<template>
  <header class="font-inter">
    <div
      class="md:w-[1351px] w-fit h-85 bg-cover bg-center"
      :style="{ backgroundImage: `url(${ContactImage})` }"
    >
      <div class="p-20 flex flex-col gap-[6px]">
        <b class="text-midOrange">GET IN TOUCH</b>
        <div class="bg-midOrange w-[30px] h-[3px]"></div>
        <b class="text-5xl">Contact Us</b>
        <p class="text-[12px]">
          We'd love to hear from you about your throughs, <br />
          questions, feedbacks, and support to help our team.
        </p>
      </div>
    </div>
  </header>

  <main class="p-2">
    <div class="flex justify-around items-center p-10 md:flex-row flex-col">
      <div>
        <ContactReach />
      </div>
      <div>
        <ContactForm />
      </div>
    </div>
  </main>
</template>
