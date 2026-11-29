import { postProducts } from "../model/CreateProduct.js";

export const createProducts = async (req, res) => {
  try {
    const {
      productsName,
      productCategory,
      productDescription,
      productPrice,
      productStock,
      image,
    } = req.body;

    if (!productsName || !productCategory || !image) {
      return res.status(400).json({ msg: "Error On this Field" });
    }

    const imaggeConvert = Buffer.from(image, "base64");

    const uploadProduct = await postProducts({
      seller_id: req.seller.seller_id,
      productsName,
      productCategory,
      productDescription,
      productPrice,
      productStock,
      image: imaggeConvert,
    });

    res.status(201).json({ uploadProduct, msg: "Product Has Been Added!!" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "Server Error" });
  }
};
