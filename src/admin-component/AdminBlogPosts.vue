<script setup>
import { ref } from "vue";
import AutomotiveProduct from "../assets/img/Automotive.jpg";
import { Trash, PencilLine } from "@lucide/vue";
</script>

<template>
  <table class="border border-collapse table-auto w-240">
    <thead>
      <tr class="border-b">
        <th class="text-left p-2">Blog Thumnail</th>
        <th class="text-left p-2">Title</th>
        <th class="text-left p-2">Date Release</th>
        <th class="text-left p-2">Status</th>
        <th class="text-left p-2">Actions</th>
      </tr>
    </thead>
    <tbody class="">
      <tr class="border-b">
        <td class="text-left p-2">
          <img class="w-20" :src="AutomotiveProduct" alt="" />
        </td>
        <td class="text-left p-2">New UI Theme</td>
        <td class="text-left p-2">10-20-2026</td>
        <td class="text-left p-2">Publish</td>
        <td class="text-left p-2 flex items-center gap-2 py-5">
          <button class="border p-1 rounded cursor-pointer">
            <Trash size="18" />
          </button>
          <button class="border p-1 rounded cursor-pointer">
            <PencilLine size="18" />
          </button>
        </td>
      </tr>
    </tbody>
  </table>
</template>
