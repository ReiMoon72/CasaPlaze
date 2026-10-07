<script setup>
import { Plus, NotepadText, Store, Rss } from "@lucide/vue";
import { ref } from "vue";
</script>

<template>
  <main class="font-inter p-2">
    <div class="bg-white shadow-xl/20 p-2 w-fit flex flex-col gap-2">
      <!--Header-->
      <div>
        <b class="text-[20px]">Quick Links</b>
      </div>
      <!--Links-->
      <div class="flex flex-col gap-2">
        <!--Add Product-->
        <div class="bg-orange-300 p-[6px] flex items-center gap-10 rounded-md cursor-pointer">
          <div class="flex items-center gap-2">
            <Plus class="bg-midOrange rounded-full p-1 text-white" size="28" />
            <p class="font-semibold">Add New Product</p>
          </div>
          <button class="cursor-pointer">-></button>
        </div>
        <!--Viewing Order-->
        <div class="bg-orange-300 p-[6px] flex items-center gap-[80px] rounded-md cursor-pointer">
          <div class="flex items-center gap-2">
            <NotepadText
              class="bg-midOrange rounded-full p-1 text-white"
              size="28"
            />
            <p class="font-semibold">View Orders</p>
          </div>
          <button class="cursor-pointer">-></button>
        </div>
        <!--Viewing Store-->
        <div class="bg-orange-300 p-[6px] flex items-center gap-[89px] rounded-md cursor-pointer">
          <div class="flex items-center gap-2">
            <Store class="bg-midOrange rounded-full p-1 text-white" size="28" />
            <p class="font-semibold">View Store</p>
          </div>
          <button class="cursor-pointer">-></button>
        </div>
        <!--Blog-->
        <div class="bg-orange-300 p-[6px] flex items-center gap-[140px] rounded-md cursor-pointer">
          <div class="flex items-center gap-2">
            <Rss class="bg-midOrange rounded-full p-1 text-white" size="28" />
            <p class="font-semibold">Blog</p>
          </div>
          <button class="cursor-pointer">-></button>
        </div>
      </div>
    </div>
  </main>
</template>
