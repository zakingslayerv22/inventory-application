const db = require("../db/genresQueries");

const displayGenres = async (req, res) => {
  const genres = await db.getAllGenres();
  res.render("genres/index", { genres, pageTitle: "All Genres" });
};

module.exports = {
  displayGenres,
};
