import {
  fetchImageBooksProducts,
  booksSuppliesText,
} from "../model/BooksSupplies.model.js";

export async function fetchTextProductBook(req, res) {
  try {
    const fetchText = await booksSuppliesText();

    if (!fetchText) {
      return res.status(404).json({ msg: "No PRODCUTS YET." });
    }

    res.json(fetchText);
  } catch (error) {
    res.status(500).json({ msg: "Error in fetching school supplies text" });
    console.log("Error in fetching school supplies text", error);
  }
}

export async function fetchIMageProducts(req, res) {
  try {
    const fetchImageProducts = await fetchImageBooksProducts(
      Number(req.params.product_id),
    );

    if (!fetchImageProducts) {
      return res.status(404).json({ msg: "No PRODCUTS YET. IMAGE" });
    }

    res.set("Content-Type", "image/png");
    res.send(fetchImageProducts);
  } catch (error) {
    res.status(500).json({ msg: "Error in fetching the image products" });
    console.log("Error in fetching the image products", error);
  }
}
