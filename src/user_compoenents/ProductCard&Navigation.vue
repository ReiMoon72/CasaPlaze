<script setup>
import { ref } from "vue";
import Clothes from "../assets/img/clotchesProduct.jpg";
import Appliances from "../assets/img/HomeAppliances.jpg";
import AutomotiveImg from "../assets/img/Automotive.jpg";
import PetSupplies from "../assets/img/PetSup.jpg";
import Toys from "../assets/img/TOys.jpg";
import Accessories from "../assets/img/Access.jpg";
import Foods from "../assets/img/Pods.jpg";
import SportItem from "../assets/img/Spurt.jpg";
import SchoolSuppliesBook from "../assets/img/schoolSuplies.jpg";
import { CirclePlus } from "@lucide/vue";
import { useRouter } from "vue-router";

const router = useRouter();

const clotchesProducts = () => {
  router.push("/clothes-products");
};

const homeApplinces = () => {
  router.push("/home-appliances");
};

const automotiveButton = () => {
  router.push("/automotive");
};

const petsuppliesButton = () => {
  router.push("/pet-supplies");
};

const toyHobiesButton = () => {
  router.push("/toy-hobbies");
};

const accessoriesButton = () => {
  router.push("/accessories");
};

const foodsFruitsButton = () => {
  router.push("/foods-fruits");
};

const sportsProductsButton = () => {
  router.push("/sports");
};

const schoolSuppliesButton = () => {
  router.push("/school-supplies");
};
</script>

<template>
  <main class="font-inter p-2">
    <div
      class="flex md:flex-row items-center p-10 justify-between flex-wrap flex-col gap-5"
    >
      <!--Navigation Part-->
      <div class="bg-navy w-60 text-white rounded-md h-fit mb-auto">
        <div class="flex flex-col items-start gap-[10px] p-2">
          <div>
            <b class="text-[20px]">Product Categories</b>
          </div>
          <button>All Categories</button>
          <button>Clothes & Fashion</button>
          <button>Home Appliances</button>
          <button>Automotive</button>
          <button>Pet Supplies</button>
          <button>Toys & Hobbies</button>
          <button>Accessories</button>
          <button>Foods & Fruits</button>
          <button>Sports & Items</button>
          <button>Books & School Supplies</button>
        </div>
      </div>
      <!--Product Cards-->
      <div
        class="grid md:grid-cols-3 grid-cols-1 place-items-center gap-y-8 gap-x-19 text-white"
      >
        <!--First Product Card-->
        <div class="bg-midOrange w-70 rounded-md">
          <div class="rounded-md">
            <img class="w-70 rounded-xl p-2" :src="Clothes" alt="" />
          </div>
          <!--Text-->
          <div class="flex flex-col gap-[5px] p-2">
            <b class="text-[19px]">Clothes Products</b>
            <p>Avaible Product</p>
            <button
              class="bg-navy w-fit rounded-full p-1 cursor-pointer"
              @click="clotchesProducts"
            >
              <CirclePlus color="white" />
            </button>
          </div>
        </div>
        <!--Second Product Card-->
        <div class="bg-midOrange w-70 rounded-md">
          <div class="rounded-md">
            <img class="w-70 rounded-xl p-2" :src="Appliances" alt="" />
          </div>
          <!--Text-->
          <div class="flex flex-col gap-[5px] p-2">
            <b class="text-[19px]">Home Appliances</b>
            <p>Avaible Product</p>
            <button
              class="bg-navy w-fit rounded-full p-1 cursor-pointer"
              @click="homeApplinces"
            >
              <CirclePlus color="white" />
            </button>
          </div>
        </div>
        <!--Third Product Card-->
        <div class="bg-midOrange w-70 rounded-md">
          <div class="rounded-md">
            <img
              class="w-70 h-[191px] rounded-xl p-2"
              :src="AutomotiveImg"
              alt=""
            />
          </div>
          <!--Text-->
          <div class="flex flex-col gap-[5px] p-2">
            <b class="text-[19px]">Automotive</b>
            <p>Avaible Product</p>
            <button
              class="bg-navy w-fit rounded-full p-1 cursor-pointer"
              @click="automotiveButton"
            >
              <CirclePlus color="white" />
            </button>
          </div>
        </div>
        <!--Fourth Product Card-->
        <div class="bg-midOrange w-70 rounded-md">
          <div class="rounded-md">
            <img class="w-70 rounded-xl p-2" :src="PetSupplies" alt="" />
          </div>
          <!--Text-->
          <div class="flex flex-col gap-[5px] p-2">
            <b class="text-[19px]">Pet Supplies</b>
            <p>Avaible Product</p>
            <button
              class="bg-navy w-fit rounded-full p-1 cursor-pointer"
              @click="petsuppliesButton"
            >
              <CirclePlus color="white" />
            </button>
          </div>
        </div>
        <!--Fifth Product Card-->
        <div class="bg-midOrange w-70 rounded-md">
          <div class="rounded-md">
            <img class="w-70 rounded-xl p-2" :src="Toys" alt="" />
          </div>
          <!--Text-->
          <div class="flex flex-col gap-[5px] p-2">
            <b class="text-[19px]">Toys & Hobbies</b>
            <p>Avaible Product</p>
            <button
              class="bg-navy w-fit rounded-full p-1 cursor-pointer"
              @click="toyHobiesButton"
            >
              <CirclePlus color="white" />
            </button>
          </div>
        </div>
        <!--Sixth Product Card-->
        <div class="bg-midOrange w-70 rounded-md">
          <div class="rounded-md">
            <img class="w-70 rounded-xl p-2" :src="Accessories" alt="" />
          </div>
          <!--Text-->
          <div class="flex flex-col gap-[5px] p-2">
            <b class="text-[19px]">Accessories</b>
            <p>Avaible Product</p>
            <button
              class="bg-navy w-fit rounded-full p-1 cursor-pointer"
              @click="accessoriesButton"
            >
              <CirclePlus color="white" />
            </button>
          </div>
        </div>
        <!--Seventh Product Card-->
        <div class="bg-midOrange w-70 rounded-md">
          <div class="rounded-md">
            <img class="w-70 rounded-xl p-2" :src="Foods" alt="" />
          </div>
          <!--Text-->
          <div class="flex flex-col gap-[5px] p-2">
            <b class="text-[19px]">Foods and Fruits</b>
            <p>Avaible Product</p>
            <button
              class="bg-navy w-fit rounded-full p-1 cursor-pointer"
              @click="foodsFruitsButton"
            >
              <CirclePlus color="white" />
            </button>
          </div>
        </div>
        <!--Eighth Product Card-->
        <div class="bg-midOrange w-70 rounded-md">
          <div class="rounded-md">
            <img class="w-70 rounded-xl p-2" :src="SportItem" alt="" />
          </div>
          <!--Text-->
          <div class="flex flex-col gap-[5px] p-2">
            <b class="text-[19px]">Sport & Item</b>
            <p>Avaible Product</p>
            <button
              class="bg-navy w-fit rounded-full p-1 cursor-pointer"
              @click="sportsProductsButton"
            >
              <CirclePlus color="white" />
            </button>
          </div>
        </div>
        <!--Nine Product Card-->
        <div class="bg-midOrange w-70 rounded-md">
          <div class="rounded-md">
            <img class="w-70 rounded-xl p-2" :src="SchoolSuppliesBook" alt="" />
          </div>
          <!--Text-->
          <div class="flex flex-col gap-[5px] p-2">
            <b class="text-[19px]">Books & School Supplies</b>
            <p>Avaible Product</p>
            <button
              class="bg-navy w-fit rounded-full p-1 cursor-pointer"
              @click="schoolSuppliesButton"
            >
              <CirclePlus color="white" />
            </button>
          </div>
        </div>
      </div>
    </div>
  </main>
</template>
