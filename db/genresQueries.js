const pool = require("./pool");

const queries = {
  getAllGenres: "SELECT * FROM genres ORDER BY name ASC;",
  getGenreById: "SELECT * FROM genres WHERE id = ($1);",
  getGamesByGenre:
    "SELECT gms.id, gms.title, gms.developer, gms.release_date, gms.price, gms.quantity FROM genres as gns INNER JOIN games AS gms ON gns.id = gms.genre_id WHERE gns.id = ($1);",
  updateGenreById:
    "UPDATE genres SET name = ($1), description = ($2) WHERE id = ($3);",
  createGenre:
    "INSERT INTO genres (name, description) VALUES (($1), ($2)) RETURNING id;",
  deleteGamesByGenreId: "DELETE FROM games WHERE genre_id = ($1)",
  deleteGenreById: "DELETE FROM genres WHERE id = ($1)",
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

const createGenre = async (genreObject) => {
  const { name, description } = genreObject;
  const { rows } = await pool.query(queries.createGenre, [name, description]);
  return rows[0];
};

const deleteGamesByGenreId = async (genreId) => {
  await pool.query(queries.deleteGamesByGenreId, [genreId]);
};

const deleteGenreById = async (id) => {
  await pool.query(queries.deleteGenreById, [id]);
};

module.exports = {
  getAllGenres,
  getGenreById,
  getGamesByGenreId,
  updateGenreById,
  createGenre,
  deleteGamesByGenreId,
  deleteGenreById,
};
