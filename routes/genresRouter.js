const { Router } = require("express");
const genresRouter = Router();
const controller = require("../controllers/genreController");

genresRouter.post("/:id/delete", controller.deleteGenresWithGamesPost);
genresRouter.post("/", controller.createGenrePost);
genresRouter.get("/new", controller.createGenreGet);
genresRouter.post("/:id/update", controller.updateGenrePost);
genresRouter.get("/:id/edit", controller.showFormGet);
genresRouter.get("/:id", controller.displayGenreWithGamesGet);
genresRouter.get("/", controller.displayGenresGet);

module.exports = genresRouter;
