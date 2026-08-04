const { Router } = require("express");
const gamesRouter = Router();
const controller = require("../controllers/gameController");

gamesRouter.post("/:id/delete", controller.deleteGamePost);
gamesRouter.post("/", controller.createGamePost);
gamesRouter.get("/new", controller.createGameGet);
gamesRouter.post("/:id/update", controller.updateGamePost);
gamesRouter.get("/:id/edit", controller.showFormGet);
gamesRouter.get("/:id", controller.displayGameDetailsGet);
gamesRouter.get("/", controller.displayAllGamesGet);

module.exports = gamesRouter;
