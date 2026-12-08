import {
  fetchTextProductsAppliances,
  imageFunctionProductsAppliances,
} from "../model/AppliancesFetchProdcuts.model.js";

export async function imageGetter(req, res) {
  try {
    const textAppliances = await fetchTextProductsAppliances();

    if (!textAppliances.length) {
      return res.status(404).json({ msg: "Text Appliances Cannot Fetch" });
    }
    res.json(textAppliances);
  } catch (error) {
    res.status(500).json({ msg: "Product Appliances Text Cannot fetch" });
    console.log("Error in the Appliances Controller", error);
  }
}

export async function imageFetchControllerAppliances(req, res) {
  try {
    const imageApplianceGetter = await imageFunctionProductsAppliances(
      Number(req.params.product_id),
    );

    if (!imageApplianceGetter) {
      return res.status(404).json({ msg: "Image Appliances Cannot Fetch" });
    }

    res.set("Content-Type", "image/png");
    res.send(imageApplianceGetter);
  } catch (error) {
    console.log("Error in fetching image", error);
  }
}
