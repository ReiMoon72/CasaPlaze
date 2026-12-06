import {
  clotchesProducts,
  imageClotchesModelFetch,
} from "../model/FetchClotheProduct.model.js";

export async function fetchClothesController(req, res) {
  try {
    const fetchProductClothes = await clotchesProducts();
    res.json(fetchProductClothes);
  } catch (error) {
    res.status(500).json({ msg: "There a Problem in the Controller", error });
    console.log(error);
  }
}

export async function clotchesProductImageFetch(req, res) {
  try {
    const imageClothes = imageClotchesModelFetch(Number(req.params.product_id));

    if (!imageClothes) {
      return res.status(404).json({
        msg: "Image Cannot Fetch, Image Not Found, Clothes Controller",
      });
    }

    res.set("Content-Type", "image/png");
    res.send(imageClothes);
  } catch (error) {
    console.log("Error In Controller Image Fetch Clothes, error");
  }
}
