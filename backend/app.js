import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectedDB } from "./db/Database.js";
import createUser from "./routes/createUser.js";
import userloginroute from "./routes/LoginRoutes.js";
import postProducts from "./routes/ProductCreation.js";
import productGettingFetch from "./routes/ProductFetch.route.js";
import imageProductFetch from "./routes/FetchImageProduct.js";
import blogPageRoute from "./routes/BlogPost.route.js";
import blogFetchingFile from "./routes/BlogFetching.route.js";
import sellerAccountCreating from "./routes/CreateSellerAcccount.route.js";
import sellerAccountLogin from "./routes/SellerLggin.route.js";
import SellerFetching from "./routes/SellerFetch.route.js";
import ApplicantForm from "./routes/ApplicantPost.route.js";
import ApplicantFetchAccounts from "./routes/ApplicantFetch.route.js";
import ApplicantFetchDatas from "./routes/FetchApplicants.route.js";
import statusCchangeApplicant from "./routes/ChangeStatus.route.js";
import ProductsSearching from "./routes/ProductSearch.route.js";
import FetchClothes from "./routes/FetchClotheProduct.route.js";
import FetchAppliances from "./routes/AppliancesFetchProdcuts.route.js";
import FetchAutomotive from "./routes/FetchAutomotive.route.js";
import FetchPetSupplies from "./routes/PetSupplies.route.js";
import FetchTOysProducts from "./routes/FetchProductToys.route.js";
import FetchAccessories from "./routes/Accessories.route.js";
import FetchFoodsProducts from "./routes/FoodsFruits.route.js";
import FetchSportProductss from "./routes/SporrtItem.route.js";
import FetchProductSchool from "./routes/BookSupplies.route.js";
import { rateLimiter } from "./middleware/ratelimiter.js";

dotenv.config();
const PORT = process.env.PORT || 5001;

const app = express();
app.use(cors());
app.use(rateLimiter);
app.use(express.json({ limit: "10mb" }));

app.use("/api", createUser);
app.use("/api/auth", userloginroute);
app.use("/api", postProducts);
app.use("/api", productGettingFetch);
app.use("/api", imageProductFetch);
app.use("/api/admin", blogPageRoute);
app.use("/api/admin", blogFetchingFile);
app.use("/api/admin", sellerAccountCreating);
app.use("/api/auth", sellerAccountLogin);
app.use("/api/admin", SellerFetching);
app.use("/api", ApplicantForm);
app.use("/api/admin", ApplicantFetchAccounts);
app.use("/api/admin", ApplicantFetchDatas);
app.use("/api/admin", statusCchangeApplicant);
app.use("/api", ProductsSearching);
app.use("/api", FetchClothes);
app.use("/api", FetchAppliances);
app.use("/api", FetchAutomotive);
app.use("/api", FetchPetSupplies);
app.use("/api", FetchTOysProducts);
app.use("/api", FetchAccessories);
app.use("/api", FetchFoodsProducts);
app.use("/api", FetchSportProductss);
app.use("/api", FetchProductSchool);

connectedDB();

app.listen(PORT, () => {
  console.log("Server Has Been Start");
});
