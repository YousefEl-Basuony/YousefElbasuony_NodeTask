const express = require("express");
const app = express();
const mongoose = require("mongoose");
app.use(express.json());
const User = require("./Model/Users");


const db = "mongodb://localhost:27017/Users";

mongoose
  .connect(db)
  .then(() =>{
    console
      .log("MongoDB connected...");
      app.listen(3000, () => console.log("Server running on port 3000"))
  }
  )
  .catch((err) => console.log(err));


app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));

app.get("/", async (req, res) => {
  try {
    const users = await User.find();
    res.render("index", { users });
  } catch (err) {
    console.error(err);
    res.status(500).send("Error loading names");
  }
});

app.post("/add-name", async (req, res) => {
  const { name } = req.body;
  try {
    const user = new User({ name });
    await user.save();
    res.redirect("/");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error adding user");
  }
}); 
