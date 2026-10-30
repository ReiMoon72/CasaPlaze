<script setup>
import { ref, onMounted } from "vue";
import SellerPlaceholder from "../assets/img/clotchesProduct.jpg";
import EditForm from "../SellerComponent/EditForm.vue";
import HeaderEditProduct from "../SellerComponent/HeaderEditProduct.vue";
import { productImageFetch } from "../services/ApiUrl.js";
import { useRoute } from "vue-router";

const route = useRoute();

const productID = route.params.id;
/*
TODO: 

In this one, when the seller click the button, the seller can Edit the item.
Either it was a Price, name, image, stock, or category.

Image Fetch Task Day 2 - Ongoing

Now for the next day i need to make a new Model and controlle for the EditProduct.vue file since i cannot 
reuse the same model and controller i make in the ProductCardSearch.vue.

DAY 2 

I didn't know how to fix it and i go to claude, and this is the answer, i just need to remove the onMounted and 
just use the useRoute, since it will direct me to that specific id of the image. 

Products.vue:  click Edit → router.push(`/edit-product/5`)
↓
Address bar:   /edit-product/5
↓
EditProduct:   useRoute() reads "5"
↓
<img src="/api/products/5/image">  → browser asks the backend → picture appears
*/
</script>

<template>
  <HeaderEditProduct />

  <main class="font-inter">
    <div class="flex justify-around items-center">
      <div class="p-15">
        <img
          class="w-100 rounded-xl"
          :src="`/api/edit-product/${productID}/image`"
          alt="productFetch.product_name"
        />
      </div>
      <div>
        <EditForm />
      </div>
    </div>
  </main>
</template>
