const { Router } = require("express");
const homeRouter = Router();
const controller = require("../controllers/homeController");

module.exports = homeRouter.get("/", controller.displayHomepageGamesGet);
