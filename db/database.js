const Database = require('better-sqlite3');
const path = require('path');

// SQLite-databasebestand wordt aangemaakt in dezelfde map als dit script.
const db = new Database(path.join(__dirname, 'api.db'));

// Foreign keys moeten expliciet aangezet worden in SQLite.
db.pragma('foreign_keys = ON');

db.exec(`
  CREATE TABLE IF NOT EXISTS categorieen (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    naam TEXT NOT NULL,
    beschrijving TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS artikelen (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    titel TEXT NOT NULL,
    inhoud TEXT NOT NULL,
    auteur TEXT NOT NULL,
    categorie_id INTEGER NOT NULL,
    publicatiedatum TEXT NOT NULL,
    FOREIGN KEY (categorie_id) REFERENCES categorieen(id) ON DELETE CASCADE
  );
`);

// Seed enkele voorbeelddata zodat de API meteen bruikbaar is bij het opstarten.
const aantalCategorieen = db.prepare('SELECT COUNT(*) AS c FROM categorieen').get().c;

if (aantalCategorieen === 0) {
  const insertCategorie = db.prepare(
    'INSERT INTO categorieen (naam, beschrijving) VALUES (?, ?)'
  );

  const techId = insertCategorie.run(
    'Technologie',
    'Artikelen over technologie en innovatie'
  ).lastInsertRowid;

  const sportId = insertCategorie.run(
    'Sport',
    'Artikelen over sport en beweging'
  ).lastInsertRowid;

  const cultuurId = insertCategorie.run(
    'Cultuur',
    'Artikelen over kunst, muziek en cultuur'
  ).lastInsertRowid;

  const insertArtikel = db.prepare(
    'INSERT INTO artikelen (titel, inhoud, auteur, categorie_id, publicatiedatum) VALUES (?, ?, ?, ?, ?)'
  );

  insertArtikel.run(
    'De toekomst van AI',
    'Kunstmatige intelligentie verandert razendsnel onze maatschappij en werkt door in bijna elke sector.',
    'Jan Peeters',
    techId,
    '2026-01-15'
  );
  insertArtikel.run(
    'Nieuwe chip doorbraak',
    'Onderzoekers hebben een nieuwe chiparchitectuur ontwikkeld die veel energiezuiniger is.',
    'Sofie Willems',
    techId,
    '2026-02-03'
  );
  insertArtikel.run(
    'Rode Duivels winnen',
    'De Belgische nationale ploeg won gisteren een belangrijke oefenwedstrijd.',
    'Tom De Wilde',
    sportId,
    '2026-03-10'
  );
  insertArtikel.run(
    'Nieuw museum geopend',
    'In Brussel opende deze week een nieuw museum met hedendaagse kunst.',
    'Elke Van Damme',
    cultuurId,
    '2026-04-22'
  );
}

module.exports = db;
