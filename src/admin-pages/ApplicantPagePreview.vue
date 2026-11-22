<script setup>
import { ref } from "vue";
import ApplicantPreviewNavbar from "../admin-component/ApplicantPreviewNavbar.vue";
import ApplicantPreviewAccept from "../admin-component/ApplicantPreviewAccept.vue";
</script>

<template>
  <header>
    <ApplicantPreviewNavbar />
  </header>

  <main>
    <ApplicantPreviewAccept />
  </main>
</template>
