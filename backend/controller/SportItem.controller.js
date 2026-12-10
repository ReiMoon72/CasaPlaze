import {
  fetchSportProducts,
  fetchImageProduct,
} from "../model/Sporttem.model.js";

export async function fetchTextController(req, res) {
  try {
    const fetchTextSportsProducts = await fetchSportProducts();

    if (!fetchTextSportsProducts) {
      return res.status(404).json({ msg: "No Products YET To be Posted" });
    }

    res.json(fetchTextSportsProducts);
  } catch (error) {
    res.status(500).json({ msg: "Error In The Sport Controller, Text" });
    console.log("Error In The Sport Controller, Text", error);
  }
}

export async function fetchImagetController(req, res) {
  try {
    const imageProductPosted = await fetchImageProduct(
      Number(req.params.product_id),
    );

    if (!imageProductPosted) {
      return res
        .status(404)
        .json({ msg: "No Products YET To be Posted, Image" });
    }

    res.set("Content-Type", "image/png");
    res.send(imageProductPosted);
  } catch (error) {
    res.status(500).json({ msg: "Error In The Sport Controller, Text" });
    console.log("Error In The Sport Controller, Text", error);
  }
}
