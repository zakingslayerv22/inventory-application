const db = require("../db/genresQueries");
const NotFoundError = require("../errors/NotFoundError");

const displayGenres = async (req, res) => {
  const genres = await db.getAllGenres();
  res.render("genres/index", { genres, pageTitle: "All Genres" });
};

const displayGenreWithGames = async (req, res, next) => {
  const { id } = req.params;
  const genre = await db.getGenreById(id);
  if (!genre) {
    next(new NotFoundError("Genre does not exist. Yet."));
  }
  const games = await db.getGamesByGenreId(id);

  res.render("genres/genreDetails", { pageTitle: genre.name, genre, games });
};

module.exports = {
  displayGenres,
  displayGenreWithGames,
};
