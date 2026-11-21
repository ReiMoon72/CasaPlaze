import { postApplicant } from "../services/ApiUrl.js";
import { defineStore } from "pinia";

export const postSellerApplication = defineStore("authApplicant", {
  state: () => ({
    //Forms
    applicantName: "",
    emailApplicant: "",
    storeName: "",
    businessTypeApplicant: "",
    applicantAdress: "",
    contactPerson: "",
    applicantNumber: "",
    applicantRegistration: "",
    applicantProductCategory: "",
    applicantProductType: "",

    //UI Model value
    loading: false,
  }),

  getters: {
    formValidations: (state) => {
      return (
        !!state.applicantName &&
        !!state.emailApplicant &&
        !!state.storeName &&
        !!state.businessTypeApplicant &&
        !!state.applicantAdress &&
        !!state.contactPerson &&
        !!state.applicantNumber &&
        !!state.applicantRegistration &&
        !!state.applicantProductCategory &&
        !!state.applicantProductType
      );
    },
  },

  actions: {
    async applicantFormSubmit() {
      this.loading = true;
      try {
        const formSubmitted = {
          applicantName: this.applicantName,
          emailApplicant: this.emailApplicant,
          storeName: this.storeName,
          businessTypeApplicant: this.businessTypeApplicant,
          applicantAdress: this.applicantAdress,
          contactPerson: this.contactPerson,
          applicantNumber: this.applicantNumber,
          applicantRegistration: this.applicantRegistration,
          applicantProductCategory: this.applicantProductCategory,
          applicantProductType: this.applicantProductType,
        };
        const { data } = await postApplicant.post("/apply-form", formSubmitted);
        this.applicationFormReset();
        return data;
      } catch (error) {
        console.log("Error Has Occured");
      } finally {
        this.loading = false;
      }
    },
    applicationFormReset() {
      ((this.applicantName = ""),
      (this.emailApplicant = "")
        (this.storeName = ""),
        (this.businessTypeApplicant = ""),
        (this.applicantAdress = ""),
        (this.contactPerson = ""),
        (this.applicantNumber = ""),
        (this.applicantRegistration = ""),
        (this.applicantProductCategory = ""),
        (this.applicantProductType = ""));
    },
  },
});
