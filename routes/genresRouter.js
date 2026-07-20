const { Router } = require("express");
const genresRouter = Router();
const controller = require("../controllers/genreController");

genresRouter.post("/:id/update", controller.updateGenrePost);
genresRouter.get("/:id/edit", controller.showForm);
genresRouter.use("/:id", controller.displayGenreWithGames);
genresRouter.use("/", controller.displayGenres);

module.exports = genresRouter;
