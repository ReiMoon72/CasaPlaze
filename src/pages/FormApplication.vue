<script setup>
import { Store, PackageIcon } from "@lucide/vue";
import { ref } from "vue";
</script>

<template>
  <form class="font-inter p-2">
    <div>
      <!--Header-->
      <div class="flex flex-col gap-5">
        <div>
          <b class="text-2xl">Seller Application Form</b>
          <p>
            Fill in information below to start journey as a seller <br />
            on CasaPlaze Marketplace.
          </p>
        </div>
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
      </div>
      <!--All the Forms-->
      <div>
        <!--For Business name-->
        <div>
          <label>Business/Store Name <span class="text-red-600">*</span></label>
          <input
            class="border-[1.5px] p-2 rounded-md border-gray-700"
            type="text"
            placeholder="e.g. Linda Wooden Craft"
            required
          />
        </div>
        <!--Business type-->
        <div>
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
        <!--Reg Number-->
        <div>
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
        <div>
          <label>Product Caregories <span class="text-red-600">*</span></label>
          <select class="border-[2px] p-2 rounded-md border-gray-200">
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
            class="border-[1px] rounded-md w-[450px] h-[150px]"
          ></textarea>
        </div>
      </div>
    </div>
  </form>
</template>
