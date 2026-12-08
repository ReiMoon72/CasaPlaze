import {
  fetchToysText,
  fetchToysImage,
} from "../model/FetchProductToys.model.js";

export async function fethcText(req, res) {
  try {
    const fetchtextProducts = await fetchToysText();

    if (!fetchtextProducts) {
      return res.status(404).json({ msg: "No Product Posted YET" });
    }

    res.json(fetchtextProducts);
  } catch (error) {
    res
      .status(500)
      .json({ msg: "Controller Have a Problem Fetching the text Toys" });
    console.log(error);
  }
}

export async function fetchImageProduct(req, res) {
  try {
    const { product_id } = req.params;
    const fetchImageProductssss = await fetchToysImage(
      Number(req.params.product_id),
    );

    const imageToysRows = await fetchToysImage(product_id);

    if (!fetchImageProductssss.length || !imageToysRows[0].product_image) {
      return res.status(404).json({ msg: "No Product Posted YET" });
    }

    res.set("Content-Type", "image/png");
    res.send(imageToysRows[0].product_image);
  } catch (error) {
    res
      .status(500)
      .json({ msg: "Controller Have a Problem Fetching the image Toys" });
    console.log(error);
  }
}
