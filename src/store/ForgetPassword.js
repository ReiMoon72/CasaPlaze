import { defineStore } from "pinia";
import { resetPassword } from "../services/ApiUrl.js";

export const forgetPasswordPatch = defineStore("forgetPassword", {
  state: () => ({
    email: "",
    newPassword: "",
    loadingWidget: false,
  }),

  getters: {
    formValidations: (state) => {
      return !!state.email && !!state.newPassword;
    },
  },

  actions: {
    async resetPasswords() {
      this.loadingWidget = true;
      try {
        const editAccount = {
          email: this.email,
          newPassword: this.newPassword,
        };
        //Reset The whole form here
        this.editReset();
        return data;
        const { data } = resetPassword.patch("/forgot-password", editAccount);
      } catch (error) {
        console.error("There Was a Error" + error);
        throw error;
      } finally {
        this.loadingWidget = false;
      }
    },
    editReset() {
      ((this.email = ""), (this.newPassword = ""));
    },
  },
});
