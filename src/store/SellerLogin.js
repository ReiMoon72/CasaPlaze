import { defineStore } from "pinia";
import { sellerPostAccount } from "../services/ApiUrl.js";

export const sellerFormCreate = defineStore("sellerCreating", {
  state: () => ({
    loading: false,
  }),

  actions: {
    async sellerFormSubmit() {
      this.loading = true;

      try {
        const postAccount = await sellerPostAccount.post(
          "/seller-form-creation",
          {},
        );
        return postAccount.data;
      } catch (error) {
        console.log(error);
      } finally {
        this.loading = false;
      }
    },
  },
});
