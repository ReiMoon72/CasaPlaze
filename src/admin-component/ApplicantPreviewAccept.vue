<script setup>
import { onMounted, ref } from "vue";
import { fetchDatasApplicants } from "../services/ApiUrl.js";
import { X, Check } from "@lucide/vue";
import { useRoute, useRouter } from "vue-router";

const applicantsFetchsDatas = ref([]);
const router = useRouter();
const route = useRoute();

onMounted(async () => {
  try {
    const { data } = await fetchDatasApplicants.get(
      `/applicant-preview/${route.params.id}`,
    );
    applicantsFetchsDatas.value = data;
  } catch (error) {
    console.log("Error In The Fetching", error);
  }
});

async function statusChanging(applicantDatas, status) {
  try {
    await fetchDatasApplicants.patch(
      `/applicant-preview/${route.params.id}/status`,
      { status },
    );
    applicantDatas.status = status;
    router.push({ name: "SellerApplicants" });
  } catch (error) {
    console.log("Error In Changing The Status", error);
  }
}
</script>

<template>
  <!--Making A Loader here-->

  <!--Main Fetching-->
  <main class="font-inter p-2">
    <div class="flex flex-col items-center gap-3">
      <div
        class="grid grid-cols-3 gap-10 p-5"
        v-for="applicantDatas in applicantsFetchsDatas"
        :key="applicantDatas.applicant_id"
      >
        <b class="bg-white/20 p-1.5 rounded-md shadow-md backdrop-blur-md"
          >Applicant ID:
          <span class="font-normal">{{ applicantDatas.applicant_id }}</span></b
        >
        <b class="bg-white/20 p-1.5 rounded-md shadow-md backdrop-blur-md"
          >Applicant Name:
          <span class="font-normal">{{
            applicantDatas.applicant_name
          }}</span></b
        >
        <b class="bg-white/20 p-1.5 rounded-md shadow-md backdrop-blur-md"
          >Applicant Email:
          <span class="font-normal">{{
            applicantDatas.applicant_email
          }}</span></b
        >
        <b class="bg-white/20 p-1.5 rounded-md shadow-md backdrop-blur-md"
          >Applicant Store Name:
          <span class="font-normal">{{
            applicantDatas.applicant_store
          }}</span></b
        >
        <b class="bg-white/20 p-1.5 rounded-md shadow-md backdrop-blur-md"
          >Applicant Business Type:
          <span class="font-normal">{{
            applicantDatas.applicant_businesstype
          }}</span></b
        >
        <b class="bg-white/20 p-1.5 rounded-md shadow-md backdrop-blur-md"
          >Applicant Address:
          <span class="font-normal">{{
            applicantDatas.applicant_address
          }}</span></b
        >
        <b class="bg-white/20 p-1.5 rounded-md shadow-md backdrop-blur-md"
          >Applicant Contact Person:
          <span class="font-normal">{{
            applicantDatas.applicant_person
          }}</span></b
        >
        <b class="bg-white/20 p-1.5 rounded-md shadow-md backdrop-blur-md"
          >Applicant Contact Person No.:
          <span class="font-normal">{{
            applicantDatas.applicant_person_contact
          }}</span></b
        >
        <b class="bg-white/20 p-1.5 rounded-md shadow-md backdrop-blur-md"
          >Applicant Business Registration:
          <span class="font-normal">{{
            applicantDatas.applicant_business_reg
          }}</span></b
        >
        <b class="bg-white/20 p-1.5 rounded-md shadow-md backdrop-blur-md"
          >Applicant Business Category:
          <span class="font-normal">{{
            applicantDatas.applicant_category
          }}</span></b
        >
        <b class="bg-white/20 p-1.5 rounded-md shadow-md backdrop-blur-md"
          >Applicant Why:
          <span class="font-normal">{{ applicantDatas.applicant_why }}</span></b
        >
        <b class="bg-white/20 p-1.5 rounded-md shadow-md backdrop-blur-md"
          >Applicant Status:
          <span class="font-normal">{{ applicantDatas.status }}</span></b
        >
      </div>
      <div class="flex gap-5 justify-baseline items-baseline">
        <button
          class="bg-gray text-white w-30 rounded flex p-2 items-center justify-evenly cursor-pointer"
          @click="statusChanging(applicantDatas, 'Rejected')"
        >
          <X />Reject
        </button>
        <button
          class="bg-midOrange text-white w-30 rounded flex p-2 items-center justify-evenly cursor-pointer"
          @click="statusChanging(applicantDatas, 'Accepted')"
        >
          <Check />Accept
        </button>
      </div>
    </div>
  </main>
</template>
