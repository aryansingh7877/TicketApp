const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();



app.use(cors());
app.use(express.json());



mongoose
  .connect("mongodb://127.0.0.1:27017/AryanDB")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));



const ticketRoutes = require("./routes/ticketRoutes");

app.use("/api/tickets", ticketRoutes);


app.listen(5000, () => {
  console.log("Server running on port 5000");
});