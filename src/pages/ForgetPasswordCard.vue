<script setup>
import { ArrowLeft, LockKeyhole, Clock4 } from "@lucide/vue";
import { ref } from "vue";
import { useRouter } from "vue-router";
import ForgetPasswordForm from "./ForgetPasswordForm.vue";

const router = useRouter();

const goHomeButton = () => {
  router.push("/");
};
</script>

<template>
  <main class="font-inter p-5 md:p-0">
    <div class="flex flex-col gap-2">
      <!--Header-->
      <div>
        <header class="font-inter">
          <button
            class="hidden md:flex items-center gap-2 cursor-pointer"
            @click="goHomeButton"
          >
            <ArrowLeft /> Back to Sign in
          </button>
        </header>
      </div>
      <!--Icons and Text elements-->
      <div class="flex flex-col gap-3">
        <LockKeyhole class="bg-midOrange p-3 rounded-xl" size="50" />
        <b class="text-3xl">Forgot password?</b>
        <p class="text-[12.6px]">
          No worries. Confirm your email, then choose a new <br />
          password.
        </p>
      </div>
      <!--Form Area-->
      <div>
        <ForgetPasswordForm />
      </div>
      <!--Causion-->
      <div class="flex items-center gap-3 border p-2 rounded-md">
        <Clock4 />
        <p>
          Use at least 8 characters, with a mix of letters and <br />
          numbers.
        </p>
      </div>
    </div>
  </main>
</template>
