require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");

const app = express();

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  res.send("API running");
});

mongoose.connect(MONGO_URI)
.then(() => {
    console.log("Mongo Connected");

    app.listen(PORT, () => {
        console.log(`Server Started ${PORT}`);
    });

})
.catch(err => console.log(err));