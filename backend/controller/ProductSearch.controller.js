import { searchProducts } from "../model/ProductSearch.model.js";

export async function searchsProducts(req, res) {
  try {
    const productSearch = req.query.search || "";
    const productsSearch = await searchProducts(productSearch);
    res.json(productsSearch);
  } catch (error) {
    console.log("Error Happened in the backend", error);
    res.status(500).json({ msg: "Error Happened" });
  }
}
