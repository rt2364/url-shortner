import express from "express";
import controller from "../controllers/urlController.js";
import URL from "../model/urlSchema.js";

const router = express.Router();

router.post("/", controller.handleGenerateNewURL);

router.get("/test", (req, res) => {
  res.status(200).send("router page is being accessed");
});

router.get("/:shortId", controller.handleRedirect);

export default router;
