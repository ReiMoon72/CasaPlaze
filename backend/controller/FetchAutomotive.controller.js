import {
  fetchTextProducts,
  AutomotiveImageFetch,
} from "../model/FetchAutomotive.model.js";

export async function textAutomotiveFetch(req, res) {
  try {
    const textautomotiveFetch = await fetchTextProducts();

    if (!textautomotiveFetch) {
      return res
        .status(404)
        .json({ msg: "There was no product found in the automotive" });
    }

    res.json(textautomotiveFetch);
  } catch (error) {
    res.status(500).json({ msg: "Automotive Controller Error Text" });
    console.log("Automotive Controller Error Text", error);
  }
}

export async function automotiveImageFetching(req, res) {
  try {
    const imageFetchAutomotive = await AutomotiveImageFetch(
      Number(req.params.product_id),
    );

    if (!imageFetchAutomotive) {
      return res.status(404).json({ msg: "Image Appliances Cannot Fetch" });
    }

    res.set("Content-Type", "image/png");
    res.send(imageFetchAutomotive);
  } catch (error) {
    res.status(500).json({ msg: "Image Automotive Fetch Have a error" });
    console.log("Automotive Controller Error Image Fetching", error);
  }
}
