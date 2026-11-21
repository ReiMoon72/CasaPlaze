<script setup>
import { Store, PackageIcon, FileUp, ArrowRight } from "@lucide/vue";
import { ref } from "vue";
import { postSellerApplication } from "../store/PostProducts.js";
import { storeToRefs } from "pinia";
import { useRouter } from "vue-router";

const router = useRouter();
const sellerApp = postSellerApplication();
const inputCheckboxCheck = ref(false);

const {
  applicantName,
  storeName,
  businessTypeApplicant,
  applicantAdress,
  contactPerson,
  applicantNumber,
  applicantRegistration,
  applicantProductCategory,
  applicantProductType,
  formValidations,
  loading,
} = storeToRefs(sellerApp);

async function name(params) {
  try {
    if (!emailApplicant.value.includes("@")) {
      alert("Include A Email First");
    }

    await sellerApp.applicantFormSubmit();
    router.push("/");
  } catch (error) {
    console.log("There was a error", error);
  }
}
</script>

<template>
  <form class="font-inter" @submit.prevent="submitApplicationForm">
    <div class="shadow-2xl md:w-150 w-90 rounded-md flex flex-col p-5 gap-2">
      <!--Header-->
      <div class="flex flex-col gap-5">
        <div>
          <b class="text-3xl">Seller Application Form</b>
          <p class="text-[13px]">
            Fill in information below to start journey as a seller <br />
            on CasaPlaze Marketplace.
          </p>
        </div>
      </div>
      <!--All the Forms-->
      <div class="flex flex-col gap-2 p-2">
        <div
          class="flex items-center bg-orange-200 w-55 rounded-full gap-2 h-[25px]"
        >
          <Store
            color="#fe7f2d"
            class="bg-orange-200 p-1.5 rounded-full"
            size="35"
          />
          <p class="font-semibold">Business Application</p>
        </div>
        <!--For Business name-->
        <div
          class="grid md:grid-cols-2 grid-cols-1 place-items-center gap-x-[30px] gap-y-[20px] p-2"
        >
          <div>
            <label>Name <span class="text-red-600">*</span></label>
            <input
              class="border-[1.5px] p-2 rounded-md border-gray-700"
              type="text"
              v-model="applicantName"
              placeholder="e.g. Dela Crux, Andrei Bill"
              required
            />
          </div>
          <div>
            <label>Email <span class="text-red-600">*</span></label>
            <input
              class="border-[1.5px] p-2 rounded-md border-gray-700"
              type="email"
              v-model="emailApplicant"
              placeholder="email@gmail.com"
              required
            />
          </div>
          <div>
            <label
              >Business/Store Name <span class="text-red-600">*</span></label
            >
            <input
              class="border-[1.5px] p-2 rounded-md border-gray-700"
              type="text"
              v-model="storeName"
              placeholder="e.g. Linda Wooden Craft"
              required
            />
          </div>
          <!--Business type-->
          <div class="flex flex-col">
            <label>Business Type <span class="text-red-600">*</span></label>
            <select
              class="border-[2px] p-2 rounded-md border-gray-200"
              v-model="businessTypeApplicant"
            >
              <option value="">Select business type</option>
              <option value="Individual Seller">Individual Seller</option>
              <option value="Small Business">Small Business</option>
              <option value="Online Seller">Online Seller</option>
              <option value="Retail Store">Retail Store</option>
              <option value="Home-Based Business">Home-Based Business</option>
              <option value="Manufacturer / Producer">
                Manufacturer / Producer
              </option>
              <option value="Reseller">Reseller</option>
            </select>
          </div>
          <!--Location-->
          <div>
            <label>Business Address <span class="text-red-600">*</span></label>
            <input
              class="border-[1.5px] p-2 rounded-md border-gray-700"
              type="text"
              v-model="applicantAdress"
              placeholder="Block No. Lot No. & Phase No."
              required
            />
          </div>
          <!--Contact Person-->
          <div>
            <label>Contact Person <span class="text-red-600">*</span></label>
            <input
              class="border-[1.5px] p-2 rounded-md border-gray-700"
              type="text"
              v-model="contactPerson"
              placeholder="Full name"
              required
            />
          </div>
          <!--Phone Number-->
          <div>
            <label
              >Contact Person Number <span class="text-red-600">*</span></label
            >
            <input
              class="border-[1.5px] p-2 rounded-md border-gray-700"
              type="tel"
              pattern="(+639|09)\d{9}"
              v-model="applicantNumber"
              placeholder="09654214821 or +63542145154"
              required
            />
          </div>
        </div>
        <!--Reg Number-->
        <div class="flex flex-col p-2">
          <label
            >Business Registration (DTI/SEC/Others)
            <span class="text-red-600">*</span></label
          >
          <input
            class="border-[1.5px] p-2 rounded-md border-gray-700 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
            type="number"
            v-model="applicantRegistration"
            placeholder="Enter Registration Number (Optional)"
            required
          />
        </div>
        <!--Product Info-->
        <div class="flex flex-col gap-2">
          <div
            class="flex items-center bg-orange-200 w-55 rounded-full gap-2 h-[25px]"
          >
            <PackageIcon
              color="#fe7f2d"
              size="35"
              class="bg-orange-200 p-1.5 rounded-full"
            />
            <p class="font-semibold">Product Information</p>
          </div>
          <!--Product Categories-->
          <div class="flex flex-col">
            <label
              >Product Caregories <span class="text-red-600">*</span></label
            >
            <select
              class="border-[2px] p-2 rounded-md border-gray-200 text-justify"
              v-model="applicantProductCategory"
            >
              <option value="">Choose A Product Categories</option>
              <option value="Electronics">Electronics</option>
              <option value="Appliances">Appliances</option>
              <option value="Clothes">Clothes</option>
              <option value="Sports">Sports</option>
              <option value="Toys & Games">Toys & Games</option>
              <option value="Automotive">Automotive</option>
              <option value="Medicine">Medicine</option>
              <option value="School Supplies">School Supplies</option>
              <option value="Shoes & Bags">Shoes & Bags</option>
              <option value="Pet Supplies">Pet Supplies</option>
            </select>
          </div>
          <!--Product Categories-->
          <div class="flex flex-col">
            <label
              >What type of products do you sell
              <span class="text-red-600">*</span></label
            >
            <textarea
              class="border-[1px] rounded-md md:w-[539px] w-[305px] h-[150px]"
              v-model="applicantProductType"
            ></textarea>
          </div>
        </div>
        <!--Submit Btn-->
        <div class="flex flex-col gap-2">
          <div class="flex items-center gap-3">
            <input
              class="cursor-pointer"
              type="checkbox"
              v-model="inputCheckboxCheck"
            />
            <p>
              By creating an Account, you agree to our
              <span class="text-midOrange font-bold">Terms & Conditions</span>
              <br />
              and
              <span class="text-midOrange font-bold">Privacy Policy</span>
            </p>
          </div>
          <!--Button-->
          <div>
            <button
              class="text-white flex gap-2 items-center p-2 md:w-135 w-75 justify-center rounded-md duration-300"
              type="button"
              :disabled="
                (!inputCheckboxCheck && loading) ||
                (!formValidations && !emailApplicant)
              "
              :class="
                !inputCheckboxCheck
                  ? 'bg-gray-800 text-gray-100 cursor-not-allowed'
                  : 'bg-midOrange cursor-pointer'
              "
            >
              {{ loading ? "Submitting..." : "Submit" }}
              <ArrowRight color="white" />
            </button>
          </div>
        </div>
      </div>
    </div>
  </form>
</template>
