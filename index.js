const express = require("express");
const cors = require("cors");
const app = express();
const PORT = 5001;

app.use(cors());

app.get("/", (req, res) => {
  res.send("Hello world, welcome to your application");
});

// app.listen(PORT, () => {
//   console.log(`Server is running on http://localhost:${PORT}`);
// });

module.exports = { app };