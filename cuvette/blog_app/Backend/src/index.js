require('dotenv').config();
const express = require("express");
const cors = require("cors");
const Connect = require("./config/db");
const PORT = process.env.PORT
const app = express();
const route = require("./routes/route")

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use("/", route)

app.get("/", (req, res) => res.send("hello"));

app.listen(PORT, async () => {
  console.log(`Server is running on port ${PORT}`);
  await Connect();
});

