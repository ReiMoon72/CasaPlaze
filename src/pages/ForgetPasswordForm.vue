<script setup>
import {
  Mail,
  Lock,
  LockKeyhole,
  ArrowRight,
  Eye,
  EyeClosed,
} from "@lucide/vue";
import { ref } from "vue";
import { forgetPasswordPatch } from "../store/ForgetPassword.js";
import { storeToRefs } from "pinia";
import { useRouter } from "vue-router";

const router = useRouter();
const fotgetPass = forgetPasswordPatch();
const confirmPassword = ref("");
const showPassword = ref(false);
const wrongPassword = ref(false);
const passwordQualification = ref(false);

const { email, newPassword, loadingWidget } = storeToRefs(fotgetPass);

const forgetPasswordSubmitButton = async () => {
  if (newPassword != confirmPassword && newPassword.value.length <= 8) {
    wrongPassword.value = true;
    return;
  }

  if (newPassword <= 8) {
    passwordQualification.value = true;
    return;
  }

  try {
    await fotgetPass.resetPasswords();
    confirmPassword.value = "";
    router.push("/login");
  } catch (error) {
    console.log(error);
  }
};
</script>

<template>
  <form @submit.prevent="forgetPasswordSubmitButton">
    <div class="flex flex-col gap-4">
      <!--Email Form-->
      <div class="flex flex-col gap-1">
        <label class="text-[14px] font-semibold">Email address</label>
        <div class="relative">
          <Mail
            class="absolute left-3 top-1/2 -translate-y-1/2 size-5 pointer-events-none"
          />
          <input
            v-model="email"
            type="email"
            placeholder="email@gmail.com"
            class="w-full border p-2 pl-10 rounded-xl"
          />
        </div>
      </div>
      <!--New Passoword-->
      <div class="flex flex-col gap-1">
        <label class="text-[14px] font-semibold">New Password</label>
        <div class="relative flex flex-col gap-2">
          <Lock
            class="absolute left-3 top-1/2 -translate-y-6 size-5 pointer-events-none"
          />
          <input
            v-model="newPassword"
            :type="showPassword ? 'text' : 'password'"
            placeholder="Enter new Password"
            class="w-full border p-2 pl-10 rounded-xl"
          />
          <button
            class="cursor-pointer px-2 w-fit"
            type="button"
            @click="showPassword = !showPassword"
          >
            <component :is="showPassword ? Eye : EyeClosed"></component>
          </button>
        </div>
      </div>
      <!--Confirm Passoword-->
      <div class="flex flex-col gap-1">
        <label class="text-[14px] font-semibold">Confirm Password</label>
        <div class="relative">
          <LockKeyhole
            class="absolute left-3 top-1/2 -translate-y-1/2 size-5 pointer-events-none"
          />
          <input
            v-model="confirmPassword"
            type="password"
            placeholder="Re-enter new password"
            class="w-full border p-2 pl-10 rounded-xl"
          />
        </div>
      </div>
      <!--Button-->
      <div>
        <button
          class="bg-midOrange flex items-center font-semibold p-2 text-white gap-2 w-full justify-center rounded-xl cursor-pointer"
          type="submit"
          :disabled="loadingWidget"
        >
          {{ loadingWidget ? "Resetting..." : "Reset Password" }}
          <ArrowRight size="20" />
        </button>
        <p v-if="wrongPassword">The Password is Miss Match</p>
        <p v-if="passwordQualification">
          Password is Below 8, password need to be 8 and above
        </p>
      </div>
    </div>
  </form>
</template>
