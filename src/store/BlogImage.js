import { defineStore } from "pinia";

export const blogImageHolder = defineStore("blogImage", {
  state: () => ({
    imagePreview: "",
    imageURL: "",
  }),

  getters: {
    imagePup: (state) => !!state.imageURL,
  },
  actions: {
    imageSetter(file) {
      const imageRenders = new FileReader();
      imageRenders.onload = () => {
        this.imageURL = imageRenders.result;
      };
      imageRenders.readAsDataURL(file);
    },
    clearImage() {
      this.imageURL = "";
    },
  },
  // return { imagePreview, imageURL, imageSetter, clearImage };
});
