import { sellerFetchAcc } from "../model/FetchSellerAccounts.model.js";

export async function controllerSellerAccount(req, res) {
  try {
    const sellersFetch = await sellerFetchAcc();
    res.json(sellersFetch);
  } catch (error) {
    console.log("Error Happened In The Controller", error);
    res.status(500).json({ msg: "Backend Has A Problem" });
  }
}
