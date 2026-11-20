<script setup>
import { PencilLine, Trash } from "@lucide/vue";
import { ref, onMounted } from "vue";

/*
PS: The table in the tamplate is only a placeholder, the data in the table can be change 
if the backend and database will be implemented
*/
</script>

<template>
  <main class="font-inter p-2">
    <div class="p-2">
      <table class="border border-collapse table-auto w-250">
        <thead>
          <tr class="border-b">
            <th class="text-left p-2">Applicant ID</th>
            <th class="text-left p-2">Applicant Name</th>
            <th class="text-left p-2">Applicant Email</th>
            <th class="text-left p-2">Applicant Category</th>
            <th class="text-left p-2">Applicant No.</th>
            <th class="text-left p-2">Actions</th>
          </tr>
        </thead>
        <tbody class="">
          <tr class="border-b">
            <td class="text-left p-2">1</td>
            <td class="text-left p-2">dfnkjdsf</td>
            <td class="text-left p-2">examplemail@gmail.com</td>
            <td class="text-left p-2">Automotive</td>
            <td class="text-left p-2">092451341544</td>
            <td class="flex gap-2 text-left p-2">
              <button
                class="border p-[2px] rounded cursor-pointer"
                @click="seeApplicant"
              >
                <PencilLine size="20" />
              </button>
              <button
                class="border p-[2px] rounded cursor-pointer"
                @click="deleteApplicant"
              >
                <Trash size="20" />
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </main>
</template>
