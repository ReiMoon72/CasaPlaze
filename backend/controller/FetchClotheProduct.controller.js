import { clotchesProducts } from "../model/FetchClotheProduct.model.js";

export async function fetchClothesController(req, res) {
  try {
    const fetchProductClothes = await clotchesProducts();
    res.json(fetchProductClothes);
  } catch (error) {
    res.status(500).json({ msg: "There a Problem in the Controller", error });
    console.log(error);
  }
}
