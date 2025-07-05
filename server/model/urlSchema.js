//mongoose defines schemas and models ,so import it over here=>allowing to save DB operations like save,update etc
import mongoose from "mongoose";

const url_Schema = new mongoose.Schema({
  redirectURL: { type: String, required: true },
  shortId: { type: String, required: true, unique:true },
  visitHistory: { type: [Date], default:[],required:true},
});

const URL = mongoose.model("url", url_Schema);
export default URL;