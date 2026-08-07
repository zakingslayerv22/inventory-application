const gamesQueries = require("../db/gamesQueries");
const genresQueries = require("../db/genresQueries");
const NotFoundError = require("../errors/NotFoundError");
const { body, validationResult } = require("express-validator");

const siteTitle = "Game Inventory";
const lengthErr = "must contain 1 to 30 characters.";

const validateUserInput = [
  body("title")
    .trim()
    .isLength({ min: 3, max: 30 })
    .withMessage(`Name ${lengthErr}`),
  body("description", "Description must contain 5 to 200 characters")
    .trim()
    .isLength({ min: 5, max: 200 }),
  body("developer")
    .trim()
    .isLength({ min: 3, max: 30 })
    .withMessage(`Developer ${lengthErr}`),
  body("release_date")
    .notEmpty()
    .isISO8601()
    .withMessage("Must be a valid ISO 8601 date format (YYYY-MM-DD)."),
  body("price")
    .notEmpty()
    .isFloat({ min: 0.01, max: 2000.0 })
    .withMessage("Price must be between 0.01 and 2000.")
    .matches(/^\d+(\.\d{1,2})?$/)
    .withMessage("Price cannot have more than 2 decimal places."),
  body("quantity")
    .notEmpty()
    .isInt({ min: 1, max: 200 })
    .withMessage("Quantity must be a whole number between 1 and 200."),
];

const displayAllGamesGet = async (req, res) => {
  const games = await gamesQueries.getAllGames();
  const promises = games.map(async (game) => {
    const genreName = await gamesQueries.getGenreByGameId(game.id);
    return { ...game, genreName };
  });

  const gamesAndGenres = await Promise.all(promises);

  res.render("games/index", {
    allGames: gamesAndGenres,
    siteTitle,
    pageTitle: "All Games",
  });
};

const displayGameDetailsGet = async (req, res) => {
  const { id } = req.params;
  const game = await gamesQueries.getGameById(id);

  if (!game) {
    return next(new NotFoundError("Game does not exist. Yet."));
  }

  const gameGenre = await gamesQueries.getGenreByGameId(id);

  res.render("games/gameDetails", {
    game,
    gameGenre,
    siteTitle,
    pageTitle: `${game.title} Details`,
  });
};

const showFormGet = async (req, res, next) => {
  const { id } = req.params;
  const existingGame = await gamesQueries.getGameById(id);
  if (!existingGame) {
    return next(new NotFoundError("Game does not exist. Yet."));
  }

  const allGenres = await genresQueries.getAllGenres();
  res.render("partials/form", {
    siteTitle,
    pageTitle: "Edit Game",
    itemType: "game",
    action: "Update",
    formActionSubmit: `/games/${existingGame.id}/update`,
    game: existingGame,
    allGenres,
  });
};

const updateGamePost = async (req, res, next) => {
  const { id } = req.params;

  const allGenres = await genresQueries.getAllGenres();
  console.log(id);
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    console.log(errors.array());
    return res.status(400).render("partials/form", {
      siteTitle,
      pageTitle: "Edit Game",
      itemType: "game",
      action: "Update",
      formActionSubmit: `/games/${id}/update`,
      game: req.body,
      allGenres,
      errors: errors.array(),
    });
  }

  const existingGame = await gamesQueries.getGameById(id);

  if (!existingGame) {
    return next(new NotFoundError("Genre does not exist. Yet."));
  }

  const {
    title,
    description,
    developer,
    release_date,
    price,
    quantity,
    genre_id,
  } = req.body;

  await gamesQueries.updateGameById({
    title,
    description,
    developer,
    release_date,
    price,
    quantity,
    genre_id,
    id,
  });

  res.redirect(`/games/${id}`);
};

const createGameGet = async (req, res) => {
  const allGenres = await genresQueries.getAllGenres();

  res.render("partials/form", {
    siteTitle,
    pageTitle: "Create Game",
    itemType: "game",
    action: "Create",
    formActionSubmit: `/games`,
    game: {},
    allGenres,
  });
};

const createGamePost = async (req, res) => {
  const allGenres = await genresQueries.getAllGenres();
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    console.log(errors.array());
    return res.status(400).render("partials/form", {
      siteTitle,
      pageTitle: "Create Game",
      itemType: "game",
      action: "Create",
      formActionSubmit: `/games`,
      game: req.body,
      allGenres,
      errors: errors.array(),
    });
  }

  const {
    title,
    description,
    developer,
    release_date,
    price,
    quantity,
    genre_id,
  } = req.body;

  const newGame = await gamesQueries.createGame({
    title,
    description,
    developer,
    release_date,
    price,
    quantity,
    genre_id,
  });

  res.redirect(`/games/${newGame.id}`);
};

const deleteGamePost = async (req, res) => {
  const { id } = req.params;
  await gamesQueries.deleteGameById(id);
  res.redirect("/games");
};

module.exports = {
  displayGameDetailsGet,
  showFormGet,
  updateGamePost: [validateUserInput, updateGamePost],
  displayAllGamesGet,
  createGameGet,
  createGamePost: [validateUserInput, createGamePost],
  deleteGamePost,
};
