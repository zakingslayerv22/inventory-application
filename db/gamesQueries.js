const pool = require("./pool");

const queries = {
  getAllGames: "SELECT * FROM games ORDER BY created_at DESC;",
};

const getAllGames = async () => {
  const { rows } = await pool.query(queries.getAllGames);
  return rows;
};

module.exports = {
  getAllGames,
};
