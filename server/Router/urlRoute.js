import express from "express";
import controller from "../controllers/urlController.js";
import URL from "../model/urlSchema.js";

const router=express.Router();

router.post("/",controller.handleGenerateNewURL);
router.get("/test",(req,res)=>{
    res.status(200).send("router page is being accessed");
});
router.get('/:shortId', async (req, res) => {
  const shortId = req.params.shortId;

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

export default router;


