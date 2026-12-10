import {
  fetchTextFoods,
  fetchImageFoodsProduct,
} from "../model/FoodsFruits.model.js";

export async function textFetch(req, res) {
  try {
    const fetchText = await fetchTextFoods();

    if (!fetchText.length) {
      return res.status(404).json({ msg: "Failed to fetch the text" });
    }

    res.json(fetchText);
  } catch (error) {
    console.log("Fruits Controller Error Text", error);
    res.status(500).json({ msg: "Fruits Controller Error Text" });
  }
}

export async function fetchImageProductsFoods(req, res) {
  try {
    const imageFetchProducts = await fetchImageFoodsProduct(
      Number(req.params.product_id),
    );

    if (!imageFetchProducts.length) {
      res.status(404).json({ msg: "Failed to fetch the Image" });
    }

    res.set("Content-Type", "image/png");
    res.send(imageFetchProducts);
  } catch (error) {
    console.log("Fruits Controller Error Image", error);
    res.status(500).json({ msg: "Fruits Controller Error Image" });
  }
}
