const { Router } = require("express");
const genresRouter = Router();
const controller = require("../controllers/genreController");

module.exports = genresRouter.get("/:id/edit", controller.showForm);
module.exports = genresRouter.use("/:id", controller.displayGenreWithGames);
module.exports = genresRouter.use("/", controller.displayGenres);
