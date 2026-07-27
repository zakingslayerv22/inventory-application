const db = require("../db/gamesQueries");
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

module.exports = {
  displayGameDetailsGet,
};
