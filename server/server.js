import dotenv from "dotenv";
dotenv.config();
import express from "express";
import cors from "cors";
import connect from "./connect.js";
import router from "./Router/urlRoute.js";

const app = express();
app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:3000' }));

app.use(express.json());
app.use("/",router);  //“Use all the routes defined in urlRouter (GET, POST, etc.) for the / path.”

app.get("/", (req, res) => {
  res.status(200).send("started");
});

const port = 5000;
connect().then(() => {
  app.listen(port, () => {
    console.log(`our server is running at port: ${port}`);
  });
});

// import mongoose wherever you "define Schemas or models"  OR  "connect to MONGODB is being settled."

// Use ../ when importing from a sibling folder
// Use ./ when importing from the same folder



