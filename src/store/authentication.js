import { defineStore } from "pinia";
import api from "../services/ApiUrl.js";

export const userAuthentication = defineStore("auth", {
  state: () => ({
    user: null,
    token: null,
  }),

  actions: {
    async login(emailUser, password) {
      try {
        const responses = await api.post("/login", {
          email,
          password,
        });

        //store the user
        this.user = responses.data.user;
        //store the token/JWT
        this.token = responses.data.token;

        //saves to the localstorage
        localStorage.setItem("user", JSON.stringify(this.user));
        localStorage.setItem("token", responses.data.token);

        return responses.data;
      } catch (error) {
        throw error.responses?.data.message || "Login Failed";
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
        this.user = localStorage.getItem("user");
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
