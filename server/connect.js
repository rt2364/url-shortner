import dotenv from "dotenv";
dotenv.config();
import mongoose from "mongoose";

const URI = process.env.MONGO_URI;

async function connect() {
// const connect=async()=>{
  if (!URI) {
    //means if MONGO_URI is undefined or .env file is not created
    console.error("MongoDB URI not found in the environemnt variables.");
    process.exit(1);
  }
  try {
    await mongoose.connect(URI);
    console.log("connection to mongoDB successful");
  } catch (err) {
    console.error("error while connecting to databse", err.message);
    process.exit(1);
  }
}
export default connect;
