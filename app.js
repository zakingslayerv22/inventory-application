const express = require("express");
const app = express();

const path = require("node:path");

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

const genresRouter = require("./routes/genresRouter");

app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));

app.use("/genres", genresRouter);

const PORT = process.env.PORT || 3000;

app.listen(PORT, (error) => {
  if (error) throw error;

  console.log(`We are listening on port ${PORT}! Allez-y!`);
});
