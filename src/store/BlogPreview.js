import { defineStore } from "pinia";

export const inputText = defineStore("bloginput", {
  state: () => ({
    blogHeader: "",
    textAreaOne: "",
    textAreaTwo: "",
  }),

  actions: {
    blogText(textArea) {
      ((this.blogHeader = textArea),
        (this.textAreaOne = textArea),
        (this.textAreaTwo = textArea));
    },
    clearText() {
      this.$reset();
    },
  },
});
