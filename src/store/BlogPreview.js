import { defineStore } from "pinia";

export const inputText = defineStore("bloginput", {
  state: () => ({
    textAreaTwo: "",
    textAreaOne: "",
    textAreaTwo: "",
  }),

  actions: {
    blogText(textArea) {
      ((this.textAreaTwo = textArea),
        (this.textAreaOne = textArea),
        (this.textAreaTwo = textArea));
    },
  },
});
