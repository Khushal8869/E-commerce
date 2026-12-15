import express from "express";
import "dotenv/config";
import db from "./configs/db.js";
import router from "./routes/index.js";
import seedAdmin from "./utils/seedAdmin.js";

const port = process.env.PORT || 8081;
const app = express();

app.use(express.json());
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", process.env.CLIENT_URL || "http://localhost:5173");
  res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept, Authorization");
  res.header("Access-Control-Allow-Methods", "GET, POST, PATCH, DELETE, OPTIONS");

  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }

  next();
});

app.use("/api", router);

db()
  .then(() => seedAdmin())
  .catch((err) => console.log(err));

app.listen(port, (error) => {
  if (error) {
    console.log(error);
    return;
  }

  console.log("Server Start...");
  console.log(`http://localhost:` + port);
});
