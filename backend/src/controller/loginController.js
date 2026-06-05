import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { findExistingUser } from "../models/registerModal.js";

async function loginUser(req, res) {
  console.log("request object is: ", req)
  console.log("response object is: ", res)
  const { email, password } = req.body;

  if (!email || !password) {
    res.status(400).json({ error: "Email and Password is required" });
    return;
  }

  if (password.length < 3) {
    res
      .status(400)
      .json({ error: "Password must be less than 8 and greater than 3" });
    return;
  }

  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  if (!emailRegex.test(email)) {
    res.status(400).json({ error: "Please enter valide email" });
    return;
  }

  const exitingUser = await findExistingUser(email);

  if (!exitingUser) {
    res.status(400).json({ error: "User not registered" });
    return;
  }

  try {
    const hashPassword = await bcrypt.compare(
      password,
      exitingUser.hash_password,
    );


    if (!hashPassword) {
      res
        .status(400)
        .json({ error: "Invalid password. Please enter a valide password" });
      return;
    }

    const token = jwt.sign({ userId: exitingUser.id }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 60 * 60 * 1000,
    });

    res
      .status(200)
      .json({ success: true, message: "User login successfully." });
  } catch (err) {
    console.log("Login error : ", err);
    res.status(500).json({ error: "Login failed. Please try again" });
  }
}

export { loginUser };
