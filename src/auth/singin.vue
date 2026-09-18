<script setup>
import { ref } from "vue";
import LoginNavbar from "../components/LoginNavbar.vue";
import { ArrowRight } from "@lucide/vue";
import AuthenticationImage from "../pages/AuthenticationImage.vue";

const checkboxDisable = ref(false);


</script>

<template>
  <header>
    <LoginNavbar />
  </header>

  <main class="font-inter">
    <!--Div Parent Element-->
    <div
      class="flex justify-between items-center flex-col lg:flex-row md:flex-col sm:flex-col md:flex-wrap lg:flex-nowrap gap-[10px] xl:pb-5"
    >
      <!--Image Container-->
      <div>
        <AuthenticationImage />
      </div>
      <form
        class="font-inter bg-gray-100 md:w-[600px] rounded-xl shadow-2xl m-auto w-93 h-[680px] md:h-[630px] p-2"
      >
        <div class="flex flex-col justify-center items-center gap-5 px-10 pt-7">
          <div class="flex flex-col items-start justify-start">
            <b class="text-4xl">Create Your Account</b>
            <p class="text-[13px]">Fill in the details below to get started</p>
          </div>
          <div>
            <label>Full Name:</label>
            <br />
            <input
              class="border-[1px] w-88 p-[3px] rounded-[4px] border-gray"
              type="text"
              v-model="fullName"
              placeholder="Enter Your Fullname"
            />
          </div>
          <div>
            <label>Email Addres:</label>
            <br />
            <input
              class="border-[1px] p-[3px] rounded-[4px] border-gray w-88"
              type="email"
              v-model="email"
              placeholder="Enter Your Email"
            />
          </div>
          <div>
            <label>Password:</label>
            <br />
            <input
              class="border-[1px] p-[3px] rounded-[4px] border-gray w-88"
              type="password"
              v-model="password"
              placeholder="Create Password"
            />
          </div>
          <div>
            <label>Confirm Password:</label>
            <br />
            <input
              class="border-[1px] p-[3px] rounded-[4px] border-gray w-88"
              type="password"
              v-model="confirmPassword"
              placeholder="Confirm Password"
            />
          </div>
          <!--This is for Terms And Conditions-->
          <div class="flex items-center gap-2">
            <input type="checkbox" v-model="checkboxDisable" />
            <p class="text-[14px]">
              I agree to the
              <span class="text-midOrange font-bold">Terms & Conditions</span>
              and
              <span class="text-midOrange font-bold">Privacy Policy</span>
            </p>
          </div>
          <div>
            <button
              class="bg-orange-600 text-white flex items-center justify-center gap-[10px] p-1.5 w-88 rounded-md cursor-pointer"
              :disabled="!checkboxDisable"
            >
              Sign Up
            </button>
          </div>
          <div class="text-center">
            <p>
              By creating an Account, you agree to our
              <span class="text-midOrange font-bold">Terms & Conditions</span>
              <br />
              and
              <span class="text-midOrange font-bold">Privacy Policy</span>
            </p>
          </div>
        </div>
      </form>
    </div>
  </main>
</template>
