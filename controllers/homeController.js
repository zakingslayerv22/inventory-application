const db = require("../db/gamesQueries");

const displayHomepageGet = async (req, res) => {
  const games = await db.getNewestGames(6);
  res.render("index", {
    games,
    siteTitle: "Game Inventory",
    pageTitle: "Latest Games",
  });
};

module.exports = { displayHomepageGet };
