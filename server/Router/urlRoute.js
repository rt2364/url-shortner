import express from "express";
import controller from "../controllers/urlController.js";
import URL from "../model/urlSchema.js";

const router=express.Router();

router.post("/",controller.handleGenerateNewURL);

router.get('/:shortId', async (req, res) => {
  const shortId = req.params.shortId;

  // Example: using a Map or database (e.g. MongoDB) to fetch original URL
  try{
    const record = await URL.findOne({ shortId });
  if (!record) {
    return res.status(404).send('Short URL not found');
  }
  // Redirect to original URL
  res.redirect(record.redirectURL);
}
catch(error){
  console.log("Error during redirect:", error);
  res.status(500).send("Internal Server Error");
}
});

router.get("/test",(req,res)=>{
    res.status(200).send("router page is being accessed");
});

export default router;


