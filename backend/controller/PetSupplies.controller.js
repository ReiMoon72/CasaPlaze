import {
  fetchPetSupliessText,
  fetchProductPetSuppliesImage,
} from "../model/PetSupplies.model.js";

export async function fetchText(req, res) {
  try {
    const fetchTextProduct = await fetchPetSupliessText();

    if (!fetchTextProduct) {
      return res.status(404).json({ msg: "There was no product YET" });
    }

    res.json(fetchTextProduct);
  } catch (error) {
    res.status(500).json({ msg: "Error In Controller of the Pet Supplies" });
    console.log("Error in the controller of the pet supplies", error);
  }
}

export async function fetchImageProduct(req, res) {
  try {
    const fetchImageProductSupplies = await fetchProductPetSuppliesImage();

    if (!fetchImageProductSupplies) {
      return res.status(404).json({ msg: "There was no product YET" });
    }

    res.json(fetchImageProductSupplies);
  } catch (error) {
    res
      .status(500)
      .json({ msg: "Error In Controller of the Pet Supplies Image" });
    console.log("Error in the controller of the pet supplies, Image", error);
  }
}
