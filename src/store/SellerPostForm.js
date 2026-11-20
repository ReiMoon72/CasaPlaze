import { defineStore } from "pinia";
import { sellerPostAccount } from "../services/ApiUrl.js";

export const sellerFormCreate = defineStore("sellerCreating", {
  // State Property
  state: () => ({
    //Form
    sellerName: "",
    sellerPassword: "",
    businessName: "",
    sellerCategory: "",
    sellerEmail: "",
    sellerPhoneNumber: "",

    //UI value
    loading: false,
  }),

  getters: {
    formValidation: (state) => {
      return (
        !!state.sellerName &&
        !!state.sellerPassword &&
        !!state.businessName &&
        !!state.sellerCategory &&
        !!state.sellerEmail &&
        !!state.sellerPhoneNumber
      );
    },
  },

  actions: {
    async submitForm() {
      this.loading = true;
      try {
        const submitFormed = {
          sellerName: this.sellerName,
          sellerPassword: this.sellerPassword,
          businessName: this.businessName,
          sellerCategory: this.sellerCategory,
          sellerEmail: this.sellerEmail,
          sellerPhoneNumber: this.sellerPhoneNumber,
        };
        const { data } = await sellerPostAccount.post(
          "/seller-form-creation",
          submitFormed,
        );
        this.formReset();
        return data;
      } catch (error) {
        console.error("There Was a Error" + error);
        throw error;
      } finally {
        this.loading = false;
      }
    },
    formReset() {
      ((this.sellerName = ""),
        (this.sellerPassword = ""),
        (this.sellerCategory = ""),
        (this.sellerPhoneNumber = ""),
        (this.sellerEmail = ""),
        (this.businessName = ""));
    },
  },
});
