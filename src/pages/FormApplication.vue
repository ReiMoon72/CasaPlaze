<script setup>
import { Store } from "@lucide/vue";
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
          class="flex items-center bg-orange-200 w-fit rounded-full gap-2 h-[25px]"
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
          <select class="border-[1px] p-2 rounded-md">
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
          <label>Business Registration (DTI/SEC/Others) <span class="text-red-600">*</span></label>
          <input
            class="border-[1.5px] p-2 rounded-md border-gray-700"
            type="text"
            placeholder="Enter Registration Number (Optional)"
            required
          />
        </div>
      </div>
    </div>
  </form>
</template>
