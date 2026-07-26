const pool = require("./pool");

const queries = {
  getAllGames: "SELECT * FROM games ORDER BY created_at DESC;",
  getNewestGames: "SELECT * FROM games ORDER BY created_at DESC LIMIT ($1);",
  getGameById: "SELECT * FROM games WHERE id = ($1);",
  getGenreByGameId:
    "SELECT genres.name FROM games INNER JOIN genres ON games.genre_id = genres.id WHERE games.id = ($1)",
};

const getAllGames = async () => {
  const { rows } = await pool.query(queries.getAllGames);
  return rows;
};

const getNewestGames = async (limit) => {
  const { rows } = await pool.query(queries.getNewestGames, [limit]);
  return rows;
};

const getGameById = async (id) => {
  const { rows } = await pool.query(queries.getGameById, [id]);
  return rows[0];
};

const getGenreByGameId = async (id) => {
  const { rows } = await pool.query(queries.getGenreByGameId, [id]);
  return rows[0].name;
};

module.exports = {
  getAllGames,
  getNewestGames,
  getGameById,
  getGenreByGameId,
};
