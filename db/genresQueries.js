const pool = require("./pool");

const queries = {
  getAllGenres: "SELECT * FROM genres ORDER BY name ASC;",
};

const getAllGenres = async () => {
  const { rows } = await pool.query(queries.getAllGenres);
  return rows;
};

module.exports = {
  getAllGenres,
};
