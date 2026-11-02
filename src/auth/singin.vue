<script setup>
import { ref } from "vue";
import LoginNavbar from "../components/LoginNavbar.vue";
import { ArrowRight } from "@lucide/vue";
import AuthenticationImage from "../pages/AuthenticationImage.vue";
import { useRouter } from "vue-router";
import { userCreating } from "../services/ApiUrl.js";

const router = useRouter();

const checkboxDisable = ref(false);
const fullName = ref("");
const passwordValidation = ref("");
const phoneNumber = ref("");
const email = ref("");
const password = ref("");
const confirmPassword = ref("");
//For the action if the password is the same
const passwordIsNotTheSame = ref("");

const buttonSignIn = async () => {
  try {
    //Confirming if the password is the same
    if (password.value != confirmPassword.value) {
      return (passwordIsNotTheSame.value = "The Password is not the same");
    }

    if (password.value.length <= 5) {
      passwordValidation.value = "Password is Short...";
    }

    const creatingUserResponse = await userCreating.post("/signin", {
      fullName: fullName.value,
      email: email.value,
      password: password.value,
      phoneNumber: phoneNumber.value,
    });

    localStorage.setItem("token", creatingUserResponse.data.token);

    ((fullName.value = ""), (password.value = ""));
    confirmPassword.value = "";
    email.value = "";
    phoneNumber.value = "";
    router.push("/login");
  } catch (error) {
    console.log("There was a error happening");
  }
};
</script>

<template>
  <header>
    <LoginNavbar />
  </header>

  <main class="font-inter">
    <!--Div Parent Element-->
    <div
      class="flex justify-between items-center flex-col lg:flex-row md:flex-col sm:flex-col md:flex-wrap lg:flex-nowrap gap-[10px] sm:pb-5"
    >
      <!--Image Container-->
      <div>
        <AuthenticationImage />
      </div>
      <form
        class="font-inter bg-gray-100 md:w-[600px] rounded-xl shadow-2xl m-auto w-93 h-[680px] md:h-[670px] p-2"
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
            <label>Contact Person <span class="text-red-600">*</span></label>
            <br />
            <input
              class="border-[1px] w-88 p-[3px] rounded-[4px] border-gray"
              type="tel"
              v-model="phoneNumber"
              pattern="(+639|09)\d{9}"
              placeholder="09654214821 or +63542145154"
              required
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
            <p class="text-red-700">{{ passwordValidation }}</p>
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
          <p class="text-red-700 font-semibold">{{ passwordIsNotTheSame }}</p>
          <!--This is for Terms And Conditions-->
          <div class="flex items-center gap-2">
            <input
              class="cursor-pointer"
              type="checkbox"
              v-model="checkboxDisable"
            />
            <p class="text-[14px]">
              I agree to the
              <span class="text-midOrange font-bold">Terms & Conditions</span>
              and
              <span class="text-midOrange font-bold">Privacy Policy</span>
            </p>
          </div>
          <div>
            <button
              class="bg-orange text-white flex items-center justify-center gap-[10px] p-1.5 w-88 rounded-md duration-300"
              @click="buttonSignIn"
              :disabled="!checkboxDisable"
              :class="
                !checkboxDisable
                  ? 'bg-gray-800 text-white cursor-not-allowed'
                  : 'bg-orange-600 cursor-pointer'
              "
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
