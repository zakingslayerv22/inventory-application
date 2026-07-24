const pool = require("./pool");

const queries = {
  getAllGames: "SELECT * FROM games ORDER BY created_at DESC;",
  getNewestGames: "SELECT * FROM games ORDER BY created_at DESC LIMIT ($1);",
};

const getAllGames = async () => {
  const { rows } = await pool.query(queries.getAllGames);
  return rows;
};

const getNewestGames = async (limit) => {
  const { rows } = await pool.query(queries.getNewestGames, [limit]);
  return rows;
};

module.exports = {
  getAllGames,
  getNewestGames,
};
