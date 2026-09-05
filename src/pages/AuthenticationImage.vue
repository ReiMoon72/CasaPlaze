<script setup>
import LoginLeftImage from "../assets/img/backgroundHomeImage.png";
</script>

<template>
  <main
    class="min-h-screen w-full bg-center bg-cover font-inter text-white p-3"
    :style="{ backgroundImage: `url(${LoginLeftImage})` }"
  >
    <div>
      <div>
        <p class="text-4xl font-semibold">
          Welcome Back to <br />
          <span class="text-midOrange">Casa Plaze Marketplace!</span>
        </p>
      </div>
      <!--For Small text-->
      <div>
        <p>
          Log in to continue shopping the best products, <br />
          exclusive deals, and more.
        </p>
      </div>
    </div>
  </main>
</template>
