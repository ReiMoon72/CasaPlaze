import { generateToken } from "../utils/jwt.js";
import { createUser } from "../model/CreatingAccount.js";

export async function userCreating(req, res) {
  try {
    const { fullName, phoneNumber, email, password } = req.body;

    //Checking if the user does fulfill all the requirements need to input
    if (!fullName || phoneNumber || email || password) {
      console.log("Missing Field");
      return res.status(400).json({ msg: "You forgot to input." });
    }

    const userCreates = await createUser(
      fullName,
      phoneNumber,
      email,
      password,
    );

    if (!userCreates) {
      return res.status(409).json({
        msg: "The User is already created",
      });
    }
    //Creating a JWT (JSON Web Token)
    const jwtToken = generateToken(creatingUser);

    //Applying a JWT to the account
    res.status(201).json({
      message: "User Account has been Created!!",
      jwtToken,
      user: {
        id: createUser.UserID,
        email: creatingUser.Email,
        fullName: creatingUser.Username,
        passsoword: creatingUser.password,
      },
    });
  } catch (error) {
    console.log("Error has Occured" + error)
    res.status(500).json({
        msg: 'Erorr has occured'
    })
  }
}
