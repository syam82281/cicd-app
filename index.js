const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("EC2 Node.js App Running Successfully!");
});

app.listen(3000, "0.0.0.0", () => {
  console.log("Server running on port 3000");
});

