import express from "express";
const router = express.Router();
import { loginUser } from "../controller/loginController.js";

router.post("/", loginUser);


export default router