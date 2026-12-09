import {
  fetchTextAccessories,
  fetchImageProduct,
} from "../model/Accessories.model.js";


export async function textFetchAccessories(req, res) {
  try {
    const fetchTextProduct = await fetchTextAccessories();

    if (!fetchTextProduct.length) {
      return res.status(404).josn({ msg: "No Accessories Product YET" });
    }

    res.json(fetchTextProduct);
  } catch (error) {
    res.status(500).json({ msg: "Accessories Backend Controller Error, Text" });
    console.log("Accessories Backend Controller Error, Text", error);
  }
}

export async function fetchImageProductAccessories(req, res) {
  try {
    const fetchImageAccessories = await fetchImageProduct(
      Number(req.params.product_id),
    );

    if (
      !fetchImageAccessories.length ||
      !fetchImageAccessories[0].product_image
    ) {
      return res.status(404).json({ msg: "No Product Posted YET, Image" });
    }

    res.set("Content-Type", "image/png");
    res.send(fetchImageAccessories[0].product_image);
  } catch (error) {
    res
      .status(500)
      .json({ msg: "Accessories Backend Controller Error, Image" });
    console.log("Accessories Backend Controller Error, Image", error);
  }
}
