const express = require("express");
const app = express();

const path = require("node:path");

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

const genresRouter = require("./routes/genresRouter");
const homeRouter = require("./routes/homeRouter");
const gamesRouter = require("./routes/gamesRouter");

const NotFoundError = require("./errors/NotFoundError");

const siteTitle = "Game Inventory";

app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));

app.use("/", homeRouter);
app.use("/genres", genresRouter);
app.use("/games", gamesRouter);

app.use((req, res, next) => {
  next(new NotFoundError("Not all those who wander are lost!"));
});

app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;

  res.status(statusCode).render("404", {
    siteTitle,
    pageTitle: statusCode === 404 ? "404 - Not Found" : "500 - Server Error",
    errorMessage: err.message || "An unexpected error occured.",
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, (error) => {
  if (error) throw error;

  console.log(`We are listening on port ${PORT}! Allez-y!`);
});
