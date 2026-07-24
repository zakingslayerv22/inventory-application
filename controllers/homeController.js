const db = require("../db/gamesQueries");

const displayHomepageGamesGet = async (req, res) => {
  const games = await db.getAllGames();
  res.render("index", {
    games,
    siteTitle: "Game Inventory",
    pageTitle: "All Games",
  });
};

module.exports = { displayHomepageGamesGet };
