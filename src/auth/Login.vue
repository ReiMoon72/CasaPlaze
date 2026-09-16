<script setup>
import { ref } from "vue";
import LoginNavbar from "../components/LoginNavbar.vue";
import AuthenticationImage from "../pages/AuthenticationImage.vue";

const emailErorr = ref("");
const emailUserAdmin = ref("");

function loginButton() {
  if (!emailUserAdmin.includes("@")) {
    emailErorr.value = "The Email has no @";
  }
}
</script>

<template>
  <header>
    <LoginNavbar />
  </header>

  <main class="font-inter">
    <div class="flex justify-between items-center xl:flex-row flex-col">
      <div>
        <AuthenticationImage />
      </div>
      <div
        class="bg-gray-100 rounded-xl shadow-2xl w-90 md:w-140 h-130 p-10 flex justify-center items-center flex-col m-auto gap-[20px]"
      >
        <div>
          <b class="text-4xl">Log In Into Your Account</b>
          <p class="text-[13px]">
            Enter your credentials to access your account
          </p>
        </div>
        <form
          class="font-inter flex justify-center items-start flex-col gap-[10px]"
          @click.prevent
        >
          <!--For Email-->
          <div>
            <label>Email: </label> <br />
            <input
              class="border-[1px] border-gray rounded-[4px] p-[4px] w-[320px]"
              type="email"
              v-model="emailUserAdmin"
              placeholder="Enter Your Email..."
            />
          </div>
          <!--For Password-->
          <div>
            <label>Password: </label> <br />
            <input
              class="border-[1px] border-gray rounded-[4px] p-[4px] bg-white w-[320px]"
              type="password"
              placeholder="Enter Your Password..."
            />
            <p class="text-red-700">{{ emailErorr }}</p>
          </div>
          <!--Forgot Password-->
          <div>
            <button
              class="text-midOrange font-semibold text-[13px] cursor-pointer"
            >
              Forgot Passoword
            </button>
          </div>
          <!--Log in Button-->
          <div>
            <button
              class="bg-midOrange text-white p-2 w-[320px] rounded-md cursor-pointer"
              @click="loginButton"
            >
              Log In
            </button>
          </div>
          <!--Text-->
          <div class="text-center text-[13px]">
            <p>
              By creating an Account, you agree to our
              <span class="text-midOrange font-bold">Terms & Conditions</span>
              <br />
              and
              <span class="text-midOrange font-bold">Privacy Policy</span>
            </p>
          </div>
        </form>
      </div>
    </div>
  </main>
</template>
