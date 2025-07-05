import { nanoid } from "nanoid";
import validUrl from "valid-url";
import urlSchema from "../model/urlSchema.js";

async function handleGenerateNewURL(req,res) {
    const body=req.body;

    //check if url provided
    if(!body.url){
        return res.status(400).json({error:"url required"});
    }

    const existing = await urlSchema.findOne({ redirectURL: body.url });
    if (existing) {
       return res.json({ id: existing.shortId });
    }

    //validating url
    if(!validUrl.isUri(body.url)){
      return res.status(400).json({error:"invalid url"});
    }

    const shortId=nanoid(8);
    console.log("Generated ID:", shortId);

    //save to DB
    await urlSchema.create({
    shortId:shortId,
    redirectURL:body.url,
    visitHistory:[],
   });
 return res.json({id:shortId});
  }

  async function handleGetAnalytics(req,res) {
    const idGenerated=req.params.shortId;
    const result= await url.findOne({idGenerated});
    return res.json({totalClicks:result.visitHistory.length,analytics:result
      .visitHistory
    });
  }
  
const controller={handleGenerateNewURL,handleGetAnalytics};
export default controller; 