import { defineStore } from "pinia";
import { loginSeller } from "../services/ApiUrl.js";

export const userAuthentication = defineStore("sellerAuth", {
  state: () => ({
    user: null,
    token: null,
  }),

  actions: {
    async sellerLogin(sellerPassword, sellerEmail) {
      try {
        const responses = await loginSeller.post("/seller-login", {
          sellerEmail,
          sellerPassword,
        });

        //store the user
        this.user = responses.data.sellerAuthentication;
        //store the token/JWT
        this.token = responses.data.sellerLoggingIn;

        //saves to the localstorage
        localStorage.setItem("user", JSON.stringify(this.user));
        localStorage.setItem("token", this.token);

        return responses.data;
      } catch (error) {
        throw error.responses?.data.msg || "Login Failed";
      }
    },
    logout() {
      this.user = null;
      this.token = null;
      localStorage.removeItem("user");
      localStorage.removeItem("token");
    },

    loadUser() {
      const userDatas = localStorage.getItem("user");
      const tokenDatas = localStorage.getItem("token");

      if (userDatas) {
        this.user = JSON.parse(userDatas);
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
