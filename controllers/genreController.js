const db = require("../db/genresQueries");
const NotFoundError = require("../errors/NotFoundError");
const { body, validationResult } = require("express-validator");

const siteTitle = "Game Inventory";
const lengthErr = "must contain 1 to 30 characters.";

const validateUserInput = [
  body("name")
    .trim()
    .isLength({ min: 3, max: 30 })
    .withMessage(`Name ${lengthErr}`),
  body("description", "Description must contain 5 to 200 characters")
    .trim()
    .isLength({ min: 5, max: 200 }),
];

const displayGenresGet = async (req, res) => {
  const genres = await db.getAllGenres();
  res.render("genres/index", { genres, siteTitle, pageTitle: "All Genres" });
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

  res.render("genres/genreDetails", {
    siteTitle,
    pageTitle: `${genre.name} Details`,
    genre,
    allGames: games,
  });
};

const showFormGet = async (req, res, next) => {
  const { id } = req.params;
  const genre = await db.getGenreById(id);
  if (!genre) {
    return next(new NotFoundError("Genre does not exist. Yet."));
  }
  res.render("partials/form", {
    siteTitle,
    pageTitle: "Edit Genre",
    itemType: "genre",
    action: "Update",
    formActionSubmit: `/genres/${genre.id}/update`,
    genre,
  });
};

const updateGenrePost = async (req, res, next) => {
  const { id } = req.params;
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    console.log(errors.array());
    return res.status(400).render("partials/form", {
      siteTitle,
      pageTitle: "Edit Genre",
      itemType: "genre",
      action: "Update",
      formActionSubmit: `/genres/${id}/update`,
      genre: req.body,
      errors: errors.array(),
    });
  }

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
    siteTitle,
    pageTitle: "Create Genre",
    itemType: "genre",
    action: "Create",
    formActionSubmit: `/genres`,
    genre: {},
  });
};

const createGenrePost = async (req, res) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    console.log(errors.array());
    return res.status(400).render("partials/form", {
      siteTitle,
      pageTitle: "Create Genre",
      itemType: "genre",
      action: "Create",
      formActionSubmit: `/genres`,
      genre: req.body,
      errors: errors.array(),
    });
  }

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
  updateGenrePost: [validateUserInput, updateGenrePost],
  createGenreGet,
  createGenrePost: [validateUserInput, createGenrePost],
  deleteGenresWithGamesPost,
};
