import { defineStore } from "pinia";
import { ref } from "vue";

export const productImageCreating = defineStore("imageCreating", () => {
  const imageFile = ref(null);

  const imageSet = (file) => {
    imageFile.value = file;
  };

  return { imageFile, imageSet };
});
