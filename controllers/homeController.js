const db = require("../db/gamesQueries");

const displayHomepageGet = async (req, res) => {
  const games = await db.getNewestGames(6);
  const promises = games.map(async (game) => {
    const genreName = await db.getGenreByGameId(game.id);
    return { ...game, genreName };
  });

  const gamesAndGenres = await Promise.all(promises);

  res.render("index", {
    allGames: gamesAndGenres,
    siteTitle: "Game Inventory",
    pageTitle: "Latest Games",
  });
};

module.exports = { displayHomepageGet };
