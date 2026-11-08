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
      if (this.imageURL) URL.revokeObjectURL(this.imageURL);
      if (!file) {
        this.imagePreview = null;
        this.imageURL = "";
        return;
      }
      imagthis.ePreview = file;
      this.imageURL = URL.createObjectURL(file);
    },
    clearImage() {
      this.imageSetter(null);
    },
  },
  // return { imagePreview, imageURL, imageSetter, clearImage };
});
