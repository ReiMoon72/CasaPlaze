import { defineStore } from "pinia";
import { loginSeller } from "../services/ApiUrl.js";

export const sellerAuthentication = defineStore("sellerAuth", {
  state: () => ({
    seller: null,
    token: null,
  }),

  actions: {
    async sellerLogin(sellerPassword, sellerEmail) {
      try {
        const responses = await loginSeller.post("/seller-login", {
          sellerEmail,
          sellerPassword,
        });

        //store the seller
        this.seller = responses.data.sellerAuthentication;
        //store the token/JWT
        this.token = responses.data.sellerLoggingIn;

        //saves to the localstorage
        localStorage.setItem("seller", JSON.stringify(this.seller));
        localStorage.setItem("token", this.token);

        return responses.data;
      } catch (error) {
        throw error.responses?.data.msg || "Login Failed";
      }
    },
    logout() {
      this.seller = null;
      this.token = null;
      localStorage.removeItem("seller");
      localStorage.removeItem("token");
    },

    loadseller() {
      const sellerDatas = localStorage.getItem("seller");
      const tokenDatas = localStorage.getItem("token");

      if (sellerDatas) {
        this.seller = JSON.parse(sellerDatas);
      }

      if (tokenDatas) {
        this.token = tokenDatas;
      }
    },
    gettingToken() {
      return this.token || localStorage.getItem("token");
    },
  },
});
