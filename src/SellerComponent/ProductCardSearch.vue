<script setup>
import { ref } from "vue";
</script>

<template>
  <main>
    <div>
      <!--Search Bar-->
      <form class="flex justify-between items-center p-2">
        <div class="flex gap-2 items-center">
          <input
            class="border rounded-full p-1.5 w-80"
            type="text"
            placeholder="Search Products..."
          />
          <button class="bg-midOrange text-white p-1.5 w-30 rounded-full cursor-pointer font-semibold">
            Search
          </button>
        </div>
        <div class="flex items-center gap-3">
            <p class="font-semibold">Sort by: </p>
            <select class="border rounded-md p-1.5 w-40 cursor-pointer">
                <option value="">Newest</option>
                <option value="">Out Of Stock</option>
            </select>
        </div>
      </form>
    </div>
  </main>
</template>
