const pool = require("./pool");

const queries = {
  getAllGenres: "SELECT * FROM genres ORDER BY name ASC;",
  getGenreById: "SELECT * FROM genres WHERE id = ($1);",
  getGamesByGenre:
    "SELECT gms.id, gms.title, gms.developer, gms.price, gms.quantity FROM games as gms LEFT JOIN genres AS gns ON gms.genre_id = ($1)",
  updateGenreById:
    "UPDATE genres SET name = ($1), description = ($2) WHERE id = ($3);",
};

const getAllGenres = async () => {
  const { rows } = await pool.query(queries.getAllGenres);
  return rows;
};

const getGenreById = async (id) => {
  const { rows } = await pool.query(queries.getGenreById, [id]);
  return rows[0];
};

const getGamesByGenreId = async (id) => {
  const { rows } = await pool.query(queries.getGamesByGenre, [id]);
  return rows;
};

const updateGenreById = async (genreObject) => {
  const { name, description, id } = genreObject;
  await pool.query(queries.updateGenreById, [name, description, id]);
};

module.exports = {
  getAllGenres,
  getGenreById,
  getGamesByGenreId,
  updateGenreById,
};
