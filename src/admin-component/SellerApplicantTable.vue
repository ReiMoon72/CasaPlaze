<script setup>
import { PencilLine, Trash } from "@lucide/vue";
import { ref, onMounted } from "vue";
import { fetchApplicantAccount } from "../services/ApiUrl.js";
import { useRoute, useRouter } from "vue-router";

const Applicants = ref([]);
const router = useRouter();
const route = useRoute();

onMounted(async () => {
  try {
    const { data } = await fetchApplicantAccount.get("/seller-applicants");
    Applicants.value = data;
  } catch (error) {
    console.error(error);
  }
});

const seeApplicant = (id) => {
  router.push({ name: "ApplicantPreview", params: { id } });
};

const deleteApplicant = () => {};
</script>

<template>
  <main class="font-inter p-2">
    <div class="p-2">
      <table class="border border-collapse table-auto w-270">
        <thead>
          <tr class="border-b">
            <th class="text-left p-2">Applicant ID</th>
            <th class="text-left p-2">Applicant Name</th>
            <th class="text-left p-2">Applicant Email</th>
            <th class="text-left p-2">Applicant Category</th>
            <th class="text-left p-2">Applicant Address</th>
            <th class="text-left p-2">Applicant Status</th>
            <th class="text-left p-2">Actions</th>
          </tr>
        </thead>
        <tbody class="">
          <tr
            class="border-b"
            v-for="applicant in Applicants"
            :key="applicant.applicant_id"
          >
            <td class="text-left p-2">{{ applicant.applicant_id }}</td>
            <td class="text-left p-2">{{ applicant.applicant_name }}</td>
            <td class="text-left p-2">{{ applicant.applicant_email }}</td>
            <td class="text-left p-2">{{ applicant.applicant_category }}</td>
            <td class="text-left p-2">{{ applicant.applicant_address }}</td>
            <td class="text-left p-2">{{ applicant.status }}</td>
            <td class="flex gap-2 text-left p-2">
              <button
                class="border p-[2px] rounded cursor-pointer"
                @click="seeApplicant(applicant.applicant_id)"
              >
                <PencilLine size="19" />
              </button>
              <button
                class="border p-[2px] rounded cursor-pointer"
                @click="deleteApplicant"
              >
                <Trash size="19" />
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </main>
</template>
