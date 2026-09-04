<script setup>
import { ShieldCheck, Tag, Lock, Headset } from "@lucide/vue";
import { ref } from "vue";
</script>

<template>
  <main class="font-inter p-2">
    <div class="flex justify-between items-center md:flex-row flex-col gap-[25px] flex-wrap">
      <!--About First-->
      <div class="text-center flex flex-col items-center">
        <ShieldCheck size="35" />
        <div>
          <b>Trusted</b>
          <p>
            All of the Seller are from Casa <br />
            Laguerta so ensure a quality, <br />
            best, and trusted sellers.
          </p>
        </div>
      </div>
      <!--ABout Second-->
      <div class="text-center flex flex-col items-center">
        <Tag size="35" />
        <div>
          <b>Great Value</b>
          <p>
            All of the Seller are from Casa Laguerta so <br />
            ensure a quality, best, and trusted sellers.
          </p>
        </div>
      </div>
      <!--About Third-->
      <div class="text-center flex flex-col items-center">
        <Lock size="35" />
        <div>
          <b>Secure</b>
          <p>
            Your security our priority. We <br />
            protect your personal information
          </p>
        </div>
      </div>
      <!--About Fourth-->
      <div class="text-center flex flex-col items-center">
        <Headset size="35" />
        <div>
          <b>Support</b>
          <p>
            Our support team is <br />
            always ready to help you.
          </p>
        </div>
      </div>
    </div>
  </main>
</template>
