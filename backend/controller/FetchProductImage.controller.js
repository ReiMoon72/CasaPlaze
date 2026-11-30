import { fetchProduct, imageFetchProduct } from "../model/FetchProduct.js";

export async function productFetching(req, res) {
  try {
    const producsFetch = await fetchProduct(req.seller.seller_id);
    res.json(producsFetch);
  } catch (error) {
    console.log("Error Just Happened" + error);
    res.status(500).json({ msg: "Product Cannot Fetch, Server Has A Problem" });
  }
}

export async function imageGetter(req, res) {
  try {
    const image = await imageFetchProduct(Number(req.params.product_id));
    if (!image)
      return res
        .status(404)
        .json({ msg: "Image Cannot Fetch, Image Not Found" });

    res.set("Content-Type", "image/png");
    res.send(image);
  } catch (error) {
    console.log("Error Has Occured" + error);
    res.status(500).json({ msg: "Server Has Error" });
  }
}
