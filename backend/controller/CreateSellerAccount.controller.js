import { createSeller } from "../model/CreateSellerAccount.js";
import { generateToken } from "../utils/jwt.js";

export async function createSellerAccountForm(req, res) {
  try {
    const {
      sellerName,
      sellerPassword,
      businessName,
      sellerCategory,
      sellerEmail,
      sellerPhoneNumber,
    } = req.body;

    //Checking if the area are have a value
    if (!sellerName || !sellerPassword || !sellerEmail) {
      return res.status(400).json({ message: "Have a missing fields" });
    }

    //Inserting the data in the database
    const insertData = await createSeller({
      sellerName,
      sellerPassword,
      businessName,
      sellerCategory,
      sellerEmail,
      sellerPhoneNumber,
    });

    //Execute if the user is already created
    if (!insertData) {
      return res.status(409).json({
        msg: "The User is already created",
      });
    }

    //Creating a JWT (JSON Web Token)
    const webTOKENSeller = generateToken(insertData);

    //Applying a JWT to the account
    res.status(201).json({
      msg: "User Account has been Created!!",
      webTOKENSeller,
      user: {
        id: createSeller.seller_id,
        sellerEmail: createSeller.seller_email,
        sellerName: createSeller.seller_name,
        sellerPassword: createSeller.seller_password,
        sellerCategory: createSeller.store_category,
        sellerPhoneNumber: createSeller.seller_number,
        businessName: createSeller.business,
      },
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "There was a problem in inserting a seller" });
    console.error(error);
  }
}
