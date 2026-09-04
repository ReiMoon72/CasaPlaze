<script setup>
import { Heart, Award, Users, Star, Globe } from "@lucide/vue";
import { ref } from "vue";
</script>

<template>
  <header class="font-inter p-2 text-center">
    <div class="flex justify-center items-center">
      <b class="text-center text-midOrange">OUR VALUES</b>
    </div>
  </header>

  <main class="font-inter p-2">
    <div
      class="flex justify-between items-center p-2 md:flex-row flex-col gap-[20px] flex-wrap"
    >
      <!--First Value-->
      <div class="text-center flex flex-col items-center">
        <Heart size="35" />
        <div>
          <b>Integrity</b>
          <p>
            We do what's right and <br />
            build trust through honesty <br />
            and transparency.
          </p>
        </div>
      </div>
      <!--Second Value-->
      <div class="text-center flex flex-col items-center">
        <Award size="35" />
        <div>
          <b>Integrity</b>
          <p>
            We are commited to offering <br />
            high quality products that <br />
            you can rely on.
          </p>
        </div>
      </div>
      <!--Third Value-->
      <div class="text-center flex flex-col items-center">
        <Users size="35" />
        <div>
          <b>Integrity</b>
          <p>
            Our customers are at the <br />
            hearth of everything <br />
            we do.
          </p>
        </div>
      </div>
      <!--Forth Value-->
      <div class="text-center flex flex-col items-center">
        <Star size="35" />
        <div>
          <b>Innovation</b>
          <p>
            We continuously improve <br />
            to provide a better <br />
            shopping experience.
          </p>
        </div>
      </div>
      <!--Fifth Value-->
      <div class="text-center flex flex-col items-center">
        <Globe size="35" />
        <div>
          <b>Community</b>
          <p>
            We support local sellers <br />
            and contribute to a <br />
            stronger community.
          </p>
        </div>
      </div>
    </div>
  </main>
</template>
