<script setup>
import { Store, PackageIcon, FileUp, ArrowRight } from "@lucide/vue";
import { ref } from "vue";

const productImageInput = ref(null);
const errorMessageFile = ref("");
const inputCheckboxCheck = ref(false);

//For the input Limiting into 5 MB
const sendProductImage = (event) => {
  const file = event.target.files[0];

  /* For the calculation for 5MB and i decide to go for this one
  becuase it looks like a .env file like.
  */
  const maxSizeFile = 5 * 1024 * 1024;
  if (file.size > maxSizeFile) {
    //Throwing this error message if the file is too much
    errorMessageFile.value = "The File is Too Much, 5MB is Decent";
    event.target.value = "";
    productImageInput.value = null;
    return;
  }

  //printing the name of the file
  productImageInput.value = file;
};
</script>

<template>
  <form class="font-inter">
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
            <label
              >Business/Store Name <span class="text-red-600">*</span></label
            >
            <input
              class="border-[1.5px] p-2 rounded-md border-gray-700"
              type="text"
              placeholder="e.g. Linda Wooden Craft"
              required
            />
          </div>
          <!--Business type-->
          <div class="flex flex-col">
            <label>Business Type <span class="text-red-600">*</span></label>
            <select class="border-[2px] p-2 rounded-md border-gray-200">
              <option value="">Select business type</option>
              <option value="">Individual Seller</option>
              <option value="">Small Business</option>
              <option value="">Online Seller</option>
              <option value="">Retail Store</option>
              <option value="">Home-Based Business</option>
              <option value="">Manufacturer / Producer</option>
              <option value="">Reseller</option>
            </select>
          </div>
          <!--Location-->
          <div>
            <label>Business Address <span class="text-red-600">*</span></label>
            <input
              class="border-[1.5px] p-2 rounded-md border-gray-700"
              type="text"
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
              placeholder="Full name"
              required
            />
          </div>
          <!--Contact Person-->
          <div>
            <label>Contact Person <span class="text-red-600">*</span></label>
            <input
              class="border-[1.5px] p-2 rounded-md border-gray-700"
              type="email"
              placeholder="you@example.com"
              required
            />
          </div>
          <!--Phone Number-->
          <div>
            <label>Contact Person <span class="text-red-600">*</span></label>
            <input
              class="border-[1.5px] p-2 rounded-md border-gray-700"
              type="tel"
              pattern="(+639|09)\d{9}"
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
            >
              <option value="">Choose A Product Categories</option>
              <option value="">Electronics</option>
              <option value="">Appliances</option>
              <option value="">Clothes</option>
              <option value="">Sports</option>
              <option value="">Toys & Games</option>
              <option value="">Automotive</option>
              <option value="">Medicine</option>
              <option value="">School Supplies</option>
              <option value="">Shoes & Bags</option>
              <option value="">Pet Supplies</option>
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
            ></textarea>
          </div>
          <!--Drop Down-->
          <div class="flex flex-col">
            <label
              >Upload a sample photo of your product
              <span class="text-red-600">*</span></label
            >
            <label
              for="fileOutput"
              class="border-[1px] rounded-md p-2 md:w-135 w-80 text-center cursor-pointer flex flex-col items-center"
            >
              Select A File
              <FileUp />
              Upload Your Photo Here JPG, PNG(5MB MAX File)
            </label>
            <input
              type="file"
              accept=".jpg,.jpeg,.png"
              id="fileOutput"
              @change="sendProductImage"
              hidden
            />
            <p v-if="productImageInput">
              {{ productImageInput?.name || "No File Has Been Input" }}
            </p>
            <p v-else>{{ errorMessageFile }}</p>
          </div>
        </div>
        <!--Submit Btn-->
        <div class="flex flex-col gap-2">
          <div class="flex items-center gap-3">
            <input type="checkbox" v-model="inputCheckboxCheck" />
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
              @click="submitApplicationForm"
              :disabled="!inputCheckboxCheck"
              :class="
                !inputCheckboxCheck
                  ? 'bg-gray-800 text-gray-100 cursor-not-allowed'
                  : 'bg-midOrange cursor-pointer'
              "
            >
              Submit Application <ArrowRight color="white" />
            </button>
          </div>
        </div>
      </div>
    </div>
  </form>
</template>
