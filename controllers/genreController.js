const db = require("../db/genresQueries");
const NotFoundError = require("../errors/NotFoundError");

const displayGenres = async (req, res) => {
  const genres = await db.getAllGenres();
  res.render("genres/index", { genres, pageTitle: "All Genres" });
};

const getGenreWithGames = async (id) => {
  return {
    genre: await db.getGenreById(id),
    games: await db.getGamesByGenreId(id),
  };
};

const displayGenreWithGames = async (req, res, next) => {
  const { id } = req.params;
  const { genre, games } = await getGenreWithGames(id);
  if (!genre) {
    next(new NotFoundError("Genre does not exist. Yet."));
  }

  res.render("genres/genreDetails", { pageTitle: genre.name, genre, games });
};

const showForm = async (req, res, next) => {
  const { id } = req.params;
  const genre = await db.getGenreById(id);
  if (!genre) {
    next(new NotFoundError("Genre does not exist. Yet."));
  }
  res.render("partials/form", {
    pageTitle: "Edit Genre",
    itemType: "genre",
    formActionSubmit: `/genres/${genre.id}/update`,
    data: genre,
  });
};

module.exports = {
  displayGenres,
  displayGenreWithGames,
  showForm,
};
