<script setup>
import { ref } from "vue";
import { fetchDatasApplicants } from "../services/ApiUrl.js";
import { X, Check } from "@lucide/vue";
</script>

<template>
  <!--Making A Loader here-->

  <!--Main Fetching-->
  <main class="font-inter p-2">
    <div class=" flex flex-col items-center gap-3">
      <div class="flex flex-col gap-3">
        <b>Applicant ID: <span class="font-normal">1</span></b>
        <b>Applicant Name: <span class="font-normal">fskhdbfsdgh</span></b>
        <b>Applicant Email: <span class="font-normal">fskhdbfsdgh</span></b>
        <b
          >Applicant Store Name: <span class="font-normal">fskhdbfsdgh</span></b
        >
        <b
          >Applicant Business Type:
          <span class="font-normal">fskhdbfsdgh</span></b
        >
        <b>Applicant Address: <span class="font-normal">fskhdbfsdgh</span></b>
        <b
          >Applicant Contact Person:
          <span class="font-normal">fskhdbfsdgh</span></b
        >
        <b
          >Applicant Contact Person No.:
          <span class="font-normal">fskhdbfsdgh</span></b
        >
        <b
          >Applicant Business Registration:
          <span class="font-normal">fskhdbfsdgh</span></b
        >
        <b
          >Applicant Business Category:
          <span class="font-normal">fskhdbfsdgh</span></b
        >
        <b>Applicant Why: <span class="font-normal">fskhdbfsdgh</span></b>
        <b>Applicant Status: <span class="font-normal">fskhdbfsdgh</span></b>
      </div>
      <div class="flex gap-5 justify-baseline items-baseline">
        <button
          class="bg-gray text-white w-30 rounded flex p-2 items-center justify-evenly cursor-pointer"
        >
          <X />Reject
        </button>
        <button
          class="bg-midOrange text-white w-30 rounded flex p-2 items-center justify-evenly cursor-pointer"
        >
          <Check />Accept
        </button>
      </div>
    </div>
  </main>
</template>
