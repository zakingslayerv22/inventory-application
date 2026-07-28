const db = require("../db/gamesQueries");
const genresQueries = require("../db/genresQueries");
const NotFoundError = require("../errors/NotFoundError");

const displayGameDetailsGet = async (req, res) => {
  const { id } = req.params;
  const game = await db.getGameById(id);

  if (!game) {
    return next(new NotFoundError("Game does not exist. Yet."));
  }

  const gameGenre = await db.getGenreByGameId(id);

  res.render("games/gameDetails", {
    game,
    gameGenre,
    siteTitle: "Game Inventory",
  });
};

const showFormGet = async (req, res, next) => {
  const { id } = req.params;
  const existingGame = await db.getGameById(id);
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

module.exports = {
  displayGameDetailsGet,
  showFormGet,
};
