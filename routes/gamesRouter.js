const { Router } = require("express");
const gamesRouter = Router();
const controller = require("../controllers/gameController");

gamesRouter.get("/:id", controller.displayGameDetailsGet);

module.exports = gamesRouter;
