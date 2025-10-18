const express = require("express");
const path = require("path");
const cors = require("cors");
const { connectToMongoDB } = require("./connect");
const urlRoute = require("./routers/url");
const URL = require("./models/url");
const scholarshipRoute = require("./routers/scholarship"); //import Scholarships

const app = express();
const PORT = 8001;
//import scholarship
app.use("/scholarships", scholarshipRoute);

connectToMongoDB("mongodb://localhost:27017/short-url") 
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.error("MongoDB Connection Error:", err));

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// view twmplate 
app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));

// Home Route
app.use("/url", urlRoute);  // router urls path
app.use("/scholarships", scholarshipRoute);
app.get("/", async (req, res) => {
  const allUrls = await URL.find().sort({ createdAt: 1 }); //waiting for response 
  res.render("index", { urls: allUrls });  // index.ejs file mei url variable 
});
// Redirect Short URL
app.get("/:shortID", async (req, res) => {
  const entry = await URL.findOneAndUpdate(
    { shortID: req.params.shortID },
  );

  if (!entry) return res.status(404).send("Short URL not found");
  res.redirect(entry.redirectURL);
});

app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
