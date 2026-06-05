import express from "express";
const router = express.Router();

router.get("/", (req, res) => {
    console.log("request recived")
    res.status(200).json({user: req.user})
});


export default router