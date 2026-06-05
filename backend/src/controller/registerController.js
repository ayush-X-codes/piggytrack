import bcrypt from "bcrypt";
import { createNewUser, findExistingUser } from "../models/registerModal.js";

async function registerUser(req, res) {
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

  if (exitingUser) {
    res.status(400).json({ error: "User already exits" });
    return;
  }

  try {
    const hashPassword = await bcrypt.hash(password, 10);
    await createNewUser(email, hashPassword);
    res
      .status(201)
      .json({ success: true, message: "User created successfully." });
  } catch (err) {
    console.log("Registration error: ", err)
    res.status(500).json({ error: "Registration failed. Please try again" });
  }
}

export { registerUser };
