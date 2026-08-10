const { Client } = require("pg");

const SQL = `
CREATE TABLE IF NOT EXISTS genres (
   id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
   name VARCHAR ( 255 ), description VARCHAR 
);

CREATE TABLE IF NOT EXISTS games (
   id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
   title VARCHAR ( 255 ),
   description VARCHAR,
   developer VARCHAR (255),
   release_date DATE,
   price NUMERIC(10,2),
   quantity INTEGER,
   created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
   genre_id INTEGER REFERENCES genres(id)
);
   
INSERT INTO genres (name, description) VALUES ('Action', 'The Action genre is defined by real-time physical challenges that test a player''s reflexes, hand-eye coordination, and tactical decision-making under pressure. At its core, gameplay revolves around intense combat, fast-paced movement, and overcoming immediate physical obstacles. Players frequently engage in gunplay, martial arts, or swordplay, necessitating precise button timing and quick thinking to defeat enemies, survive boss battles, or complete high-stakes objectives.');
INSERT INTO genres (name, description) VALUES ('Role Playing Games', 'At its core a Role Playing Game (RPG) acts as a simulator that translates a character''s personal growth, physical skills, and moral choices into numbers and story outcomes.');


INSERT INTO games (title, description, developer, release_date, price, quantity, genre_id) VALUES (
    'Resident Evil Requiem',
    'A new era of survival horror arrives with Resident Evil Requiem, the latest and most immersive entry yet in the iconic Resident Evil series. Experience terrifying survival horror with FBI analyst Grace Ashcroft, and dive into pulse-pounding action with legendary agent Leon S. Kennedy. Both of their journeys and unique gameplay styles intertwine into a heart-stopping, emotional experience that will chill you to your core.',
    'Capcom',
    '2026-02-17',
    69.99,
    100,
    1
);

INSERT INTO games (title, description, developer, release_date, price, quantity, genre_id) VALUES (
    'Elden Ring',
   'The player journeys through the game across a dying world, The Lands Between, as a Tarnished, an undead individual of no renown or name who is given a chance to attain lordship over the world through restoring the Elden Ring, said to have been shattered by a wrathful goddess',
   'FromSoftware',
   '2025-02-25',
   69.99,
   100,
   2
);

INSERT INTO games (title, description, developer, release_date, price, quantity, genre_id) VALUES (
   'Baldur''s Gate 3',
   'Baldur''s Gate 3 is a massive, choice-driven role-playing game.It is set in the legendary Dungeons & Dragons universe.',
   'Larian Studios',
   '2023-09-03',
   70.99,
   10,
   2
);
`;

async function main() {
  const connectionString = process.argv[2];

  // Safety check: If the user forgot to type an address, stop immediately
  if (!connectionString) {
    console.error("Please provide a database connection string!");
    process.exit(1);
  }
  console.log("seeding...");
  const client = new Client({
    connectionString,
  });
  await client.connect();
  await client.query(SQL);
  await client.end();
  console.log("done");
}

main();
