<script setup>
import {
  Smartphone,
  Armchair,
  Shirt,
  Volleyball,
  Panda,
  Car,
  HeartPulse,
  BookText,
  PawPrint,
  X,
  SportShoe
} from "@lucide/vue";
import { ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

const showModel = ref(false);

const closeButton = () => {
  showModel.value = false;
};

const buttonShowModel = () => {
  showModel.value = true;
};

const goLoginButton = () => {
  router.push("/login");
};

const goSignInButton = () => {
  router.push("/signin");
};
</script>

<template>
  <main class="font-inter p-2">
    <!--div parent-->
    <div class="grid lg:grid-cols-5 md:grid-cols-2 place-items-center gap-5">
      <!--First Product Card-->
      <div
        class="bg-gray-50 w-45 h-[190px] rounded-md shadow-md/30 flex flex-col items-center justify-center p-2"
      >
        <Smartphone
          class="bg-orange-300 p-[8px] w-fit rounded-full"
          size="60"
        />
        <div class="text-center">
          <b>Electronics</b>
          <p>Product Item Count</p>
          <button
            class="border-[1px] p-1.5 w-[150px] rounded-md cursor-pointer text-midOrange border-midOrange font-bold"
            @click="buttonShowModel"
          >
            View Product
          </button>
        </div>
      </div>
      <!--Second Product Card-->
      <div
        class="bg-gray-50 w-45 h-[190px] rounded-md shadow-md/30 flex flex-col items-center justify-center p-2"
      >
        <Armchair class="bg-orange-300 p-[8px] w-fit rounded-full" size="60" />
        <div class="text-center">
          <b>Appliances</b>
          <p>Product Item Count</p>
          <button
            class="border-[1px] p-1.5 w-[150px] rounded-md cursor-pointer text-midOrange border-midOrange font-bold"
          >
            View Product
          </button>
        </div>
      </div>
      <!--Third Product Card-->
      <div
        class="bg-gray-50 w-45 h-[190px] rounded-md shadow-md/30 flex flex-col items-center justify-center p-2"
      >
        <Shirt class="bg-orange-300 p-[8px] w-fit rounded-full" size="60" />
        <div class="text-center">
          <b>Clothes</b>
          <p>Product Item Count</p>
          <button
            class="border-[1px] p-1.5 w-[150px] rounded-md cursor-pointer text-midOrange border-midOrange font-bold"
          >
            View Product
          </button>
        </div>
      </div>
      <!--Fourth Product Card-->
      <div
        class="bg-gray-50 w-45 h-[190px] rounded-md shadow-md/30 flex flex-col items-center justify-center p-2"
      >
        <Volleyball
          class="bg-orange-300 p-[8px] w-fit rounded-full"
          size="60"
        />
        <div class="text-center">
          <b>Sports</b>
          <p>Product Item Count</p>
          <button
            class="border-[1px] p-1.5 w-[150px] rounded-md cursor-pointer text-midOrange border-midOrange font-bold"
          >
            View Product
          </button>
        </div>
      </div>
      <!--Fifth Product Card-->
      <div
        class="bg-gray-50 w-45 h-[190px] rounded-md shadow-md/30 flex flex-col items-center justify-center p-2"
      >
        <Panda class="bg-orange-300 p-[8px] w-fit rounded-full" size="60" />
        <div class="text-center">
          <b>Toys & Games</b>
          <p>Product Item Count</p>
          <button
            class="border-[1px] p-1.5 w-[150px] rounded-md cursor-pointer text-midOrange border-midOrange font-bold"
          >
            View Product
          </button>
        </div>
      </div>
      <!--Six Product Card-->
      <div
        class="bg-gray-50 w-45 h-[190px] rounded-md shadow-md/30 flex flex-col items-center justify-center p-2"
      >
        <Car class="bg-orange-300 p-[8px] w-fit rounded-full" size="60" />
        <div class="text-center">
          <b>Automotive</b>
          <p>Product Item Count</p>
          <button
            class="border-[1px] p-1.5 w-[150px] rounded-md cursor-pointer text-midOrange border-midOrange font-bold"
          >
            View Product
          </button>
        </div>
      </div>
      <!--Seventh Product Card-->
      <div
        class="bg-gray-50 w-45 h-[190px] rounded-md shadow-md/30 flex flex-col items-center justify-center p-2"
      >
        <HeartPulse
          class="bg-orange-300 p-[8px] w-fit rounded-full"
          size="60"
        />
        <div class="text-center">
          <b>Medicine</b>
          <p>Product Item Count</p>
          <button
            class="border-[1px] p-1.5 w-[150px] rounded-md cursor-pointer text-midOrange border-midOrange font-bold"
          >
            View Product
          </button>
        </div>
      </div>
      <!--Eighth Product Card-->
      <div
        class="bg-gray-50 w-45 h-[190px] rounded-md shadow-md/30 flex flex-col items-center justify-center p-2"
      >
        <BookText class="bg-orange-300 p-[8px] w-fit rounded-full" size="60" />
        <div class="text-center">
          <b>School Supplies</b>
          <p>Product Item Count</p>
          <button
            class="border-[1px] p-1.5 w-[150px] rounded-md cursor-pointer text-midOrange border-midOrange font-bold"
          >
            View Product
          </button>
        </div>
      </div>
      <!--Nineth Product Card-->
      <div
        class="bg-gray-50 w-45 h-[190px] rounded-md shadow-md/30 flex flex-col items-center justify-center p-2"
      >
        <SportShoe class="bg-orange-300 p-[8px] w-fit rounded-full" size="60" />
        <div class="text-center">
          <b>Shoes & Bags</b>
          <p>Product Item Count</p>
          <button
            class="border-[1px] p-1.5 w-[150px] rounded-md cursor-pointer text-midOrange border-midOrange font-bold"
          >
            View Product
          </button>
        </div>
      </div>
      <!--Nineth Product Card-->
      <div
        class="bg-gray-50 w-45 h-[190px] rounded-md shadow-md/30 flex flex-col items-center justify-center p-2"
      >
        <PawPrint class="bg-orange-300 p-[8px] w-fit rounded-full" size="60" />
        <div class="text-center">
          <b>Pet Supplies</b>
          <p>Product Item Count</p>
          <button
            class="border-[1px] p-1.5 w-[150px] rounded-md cursor-pointer text-midOrange border-midOrange font-bold"
          >
            View Product
          </button>
        </div>
      </div>
    </div>
  </main>

  <!--Modal-->
  <transition
    enter-active-class="transition duration-300 ease-out"
    enter-from-class="opacity-0 scale-95"
    enter-to-class="opacity-100 scale-100"
    leave-active-class="transition duration-200 ease-in"
    leave-from-class="opacity-100 scale-100"
    leave-to-class="opacity-0 scale-95"
  >
    <main class="font-inter p-2 text-white" v-show="showModel">
      <div
        class="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
      >
        <div
          class="bg-gray relative w-[90%] max-w-md rounded-md shadow-2xl p-2"
        >
          <div class="flex justify-end items-end p-1">
            <button class="cursor-pointer" @click="closeButton">
              <X color="white" size="30" class="bg-red-500 rounded-full" />
            </button>
          </div>
          <div class="p-2 flex flex-col gap-[10px]">
            <b>Do you alrady have a account?</b>
            <p class="text-[13px]">
              You can only view it if you have a account and log in into it.
            </p>
            <div class="flex justify-between items-center">
              <button
                class="bg-blue-500 w-[150px] p-1 rounded-md cursor-pointer hover:bg-blue-600 duration-300"
                @click="goLoginButton"
              >
                Yes
              </button>
              <button
                class="border-[2px] w-[150px] h-[35px] text-center p-1 rounded-md border-red-500 cursor-pointer hover:bg-red-600 duration-300 hover:border-none"
                @click="goSignInButton"
              >
                No
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  </transition>
</template>
