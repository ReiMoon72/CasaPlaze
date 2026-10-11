<script setup>
import { Store, Box, NotepadText } from "@lucide/vue";
import { ref } from "vue";
</script>

<template>
  <main class="font-inter">
    <div class="bg-white border p-5 border-gray w-fit flex items-center justify-center m-auto gap-10 rounded-xl">
      <!--Store Rating-->
      <div class="flex items-center gap-3">
        <Store class="bg-gray-500 p-1.5 rounded-xl" size="40" color="white" />
        <div>
          <p>Store Rating</p>
          <b>4.0</b>
        </div>
      </div>
      <!--Products Total-->
      <div class="flex items-center gap-3">
        <Box class="bg-gray-500 p-1.5 rounded-xl" size="40" color="white" />
        <div>
          <p>Total Products</p>
          <b>10</b>
        </div>
      </div>
      <!--Totals Order-->
      <div class="flex items-center gap-3">
        <NotepadText
          class="bg-gray-500 p-1.5 rounded-xl"
          size="40"
          color="white"
        />
        <div>
          <p>Total Orders</p>
          <b>50</b>
        </div>
      </div>
    </div>
  </main>
</template>
