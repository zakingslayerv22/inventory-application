const pool = require("./pool");

const queries = {
  getAllGames: "SELECT * FROM games ORDER BY created_at DESC;",
  getNewestGames: "SELECT * FROM games ORDER BY created_at DESC LIMIT ($1);",
  getGameById: "SELECT * FROM games WHERE id = ($1);",
  getGenreByGameId:
    "SELECT genres.name FROM games INNER JOIN genres ON games.genre_id = genres.id WHERE games.id = ($1)",
  updateGameById:
    "UPDATE games SET title = ($1), description = ($2), developer = ($3), release_date = ($4), price = ($5), quantity = ($6), genre_id = ($7) WHERE id = ($8);",
  createGame:
    "INSERT INTO games (title, description, developer, release_date, price, quantity, genre_id) VALUES (($1), ($2), ($3), ($4), ($5), ($6), ($7)) RETURNING id;",
  deleteGameById: "DELETE FROM games WHERE id = ($1)",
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

const updateGameById = async (gameObject) => {
  const {
    title,
    description,
    developer,
    release_date,
    price,
    quantity,
    genre_id,
    id,
  } = gameObject;

  await pool.query(queries.updateGameById, [
    title,
    description,
    developer,
    release_date,
    price,
    quantity,
    genre_id,
    id,
  ]);
};

const createGame = async (gameObject) => {
  const {
    title,
    description,
    developer,
    release_date,
    price,
    quantity,
    genre_id,
  } = gameObject;

  const { rows } = await pool.query(queries.createGame, [
    title,
    description,
    developer,
    release_date,
    price,
    quantity,
    genre_id,
  ]);

  return rows[0];
};

const deleteGameById = async (id) => {
  await pool.query(queries.deleteGameById, [id]);
};

module.exports = {
  getAllGames,
  getNewestGames,
  getGameById,
  getGenreByGameId,
  updateGameById,
  createGame,
  deleteGameById,
};
