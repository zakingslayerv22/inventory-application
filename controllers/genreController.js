const db = require("../db/genresQueries");
const NotFoundError = require("../errors/NotFoundError");

const displayGenresGet = async (req, res) => {
  const genres = await db.getAllGenres();
  res.render("genres/index", { genres, pageTitle: "All Genres" });
};

const getGenreWithGames = async (id) => {
  return {
    genre: await db.getGenreById(id),
    games: await db.getGamesByGenreId(id),
  };
};

const displayGenreWithGamesGet = async (req, res, next) => {
  const { id } = req.params;
  const { genre, games } = await getGenreWithGames(id);
  if (!genre) {
    return next(new NotFoundError("Genre does not exist. Yet."));
  }

  res.render("genres/genreDetails", { pageTitle: genre.name, genre, games });
};

const showFormGet = async (req, res, next) => {
  const { id } = req.params;
  const genre = await db.getGenreById(id);
  if (!genre) {
    return next(new NotFoundError("Genre does not exist. Yet."));
  }
  res.render("partials/form", {
    pageTitle: "Edit Genre",
    itemType: "genre",
    action: "Update",
    formActionSubmit: `/genres/${genre.id}/update`,
    data: genre,
  });
};

const updateGenrePost = async (req, res, next) => {
  const { id } = req.params;
  const existingGenre = await db.getGenreById(id);

  if (!existingGenre) {
    return next(new NotFoundError("Genre does not exist. Yet."));
  }

  const { name, description } = req.body;
  await db.updateGenreById({ name, description, id });

  res.redirect(`/genres/${id}`);
};

const createGenreGet = (req, res) => {
  res.render("partials/form", {
    pageTitle: "Create Genre",
    itemType: "genre",
    action: "Create",
    formActionSubmit: `/genres`,
    data: {},
  });
};

const createGenrePost = async (req, res) => {
  const { name, description } = req.body;

  const newGenre = await db.createGenre({ name, description });

  res.redirect(`/genres/${newGenre.id}`);
};

const deleteGenresWithGamesPost = async (req, res) => {
  const { id } = req.params;
  await db.deleteGamesByGenreId(id);
  await db.deleteGenreById(id);
  res.redirect("/genres");
};

module.exports = {
  displayGenresGet,
  displayGenreWithGamesGet,
  showFormGet,
  updateGenrePost,
  createGenreGet,
  createGenrePost,
  deleteGenresWithGamesPost,
};
