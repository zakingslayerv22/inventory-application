const gamesQueries = require("../db/gamesQueries");
const genresQueries = require("../db/genresQueries");
const NotFoundError = require("../errors/NotFoundError");

const displayAllGamesGet = async (req, res) => {
  const games = await gamesQueries.getAllGames();
  res.render("games/index", {
    games,
    siteTitle: "Game Inventory",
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
    siteTitle: "Game Inventory",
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
    pageTitle: "Create Game",
    itemType: "game",
    action: "Create",
    formActionSubmit: `/games`,
    game: {},
    allGenres,
  });
};

const createGamePost = async (req, res) => {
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
  await gamesQueries.deleteGameById(id)
  res.redirect("/games");
};

module.exports = {
  displayGameDetailsGet,
  showFormGet,
  updateGamePost,
  displayAllGamesGet,
  createGameGet,
  createGamePost,
  deleteGamePost
};
