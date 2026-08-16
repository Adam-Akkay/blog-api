const express = require('express');
const router = express.Router();
const db = require('../db/database');
const { validateArtikel } = require('../middleware/validate');

// GET /api/artikelen?limit=&offset=
// Lijst van alle artikelen, met paginatie.
router.get('/', (req, res) => {
  let { limit, offset } = req.query;
  limit = parseInt(limit, 10);
  offset = parseInt(offset, 10);
  if (isNaN(limit) || limit <= 0) limit = 20;
  if (isNaN(offset) || offset < 0) offset = 0;

  const data = db
    .prepare('SELECT * FROM artikelen ORDER BY id LIMIT ? OFFSET ?')
    .all(limit, offset);
  const total = db.prepare('SELECT COUNT(*) AS c FROM artikelen').get().c;

  res.json({ total, limit, offset, data });
});

// GET /api/artikelen/search?titel=&auteur=
// Zoeken kan op titel en/of auteur (minstens één van de twee is verplicht).
// Let op: deze route moet vóór "/:id" staan, anders vangt Express "search" op als een id.
router.get('/search', (req, res) => {
  const { titel, auteur } = req.query;

  if (!titel && !auteur) {
    return res.status(400).json({
      error: 'Geef minstens één query parameter mee: "titel" en/of "auteur", bv. /api/artikelen/search?titel=AI',
    });
  }

  let query = 'SELECT * FROM artikelen WHERE 1=1';
  const params = [];

  if (titel) {
    query += ' AND titel LIKE ?';
    params.push(`%${titel}%`);
  }
  if (auteur) {
    query += ' AND auteur LIKE ?';
    params.push(`%${auteur}%`);
  }

  const data = db.prepare(query).all(...params);
  res.json({ data });
});

// GET /api/artikelen/:id
router.get('/:id', (req, res) => {
  const artikel = db.prepare('SELECT * FROM artikelen WHERE id = ?').get(req.params.id);

  if (!artikel) {
    return res.status(404).json({ error: 'Artikel niet gevonden.' });
  }

  res.json(artikel);
});

// POST /api/artikelen
router.post('/', validateArtikel, (req, res) => {
  const { titel, inhoud, auteur, categorie_id, publicatiedatum } = req.body;

  const categorie = db.prepare('SELECT * FROM categorieen WHERE id = ?').get(categorie_id);
  if (!categorie) {
    return res.status(400).json({ errors: [`Categorie met id ${categorie_id} bestaat niet.`] });
  }

  const result = db
    .prepare(
      'INSERT INTO artikelen (titel, inhoud, auteur, categorie_id, publicatiedatum) VALUES (?, ?, ?, ?, ?)'
    )
    .run(titel.trim(), inhoud.trim(), auteur.trim(), Number(categorie_id), publicatiedatum.trim());

  const nieuwArtikel = db.prepare('SELECT * FROM artikelen WHERE id = ?').get(result.lastInsertRowid);
  res.status(201).json(nieuwArtikel);
});

// PUT /api/artikelen/:id
router.put('/:id', validateArtikel, (req, res) => {
  const bestaande = db.prepare('SELECT * FROM artikelen WHERE id = ?').get(req.params.id);
  if (!bestaande) {
    return res.status(404).json({ error: 'Artikel niet gevonden.' });
  }

  const { titel, inhoud, auteur, categorie_id, publicatiedatum } = req.body;

  const categorie = db.prepare('SELECT * FROM categorieen WHERE id = ?').get(categorie_id);
  if (!categorie) {
    return res.status(400).json({ errors: [`Categorie met id ${categorie_id} bestaat niet.`] });
  }

  db.prepare(
    'UPDATE artikelen SET titel = ?, inhoud = ?, auteur = ?, categorie_id = ?, publicatiedatum = ? WHERE id = ?'
  ).run(titel.trim(), inhoud.trim(), auteur.trim(), Number(categorie_id), publicatiedatum.trim(), req.params.id);

  const bijgewerkt = db.prepare('SELECT * FROM artikelen WHERE id = ?').get(req.params.id);
  res.json(bijgewerkt);
});

// DELETE /api/artikelen/:id
router.delete('/:id', (req, res) => {
  const bestaande = db.prepare('SELECT * FROM artikelen WHERE id = ?').get(req.params.id);
  if (!bestaande) {
    return res.status(404).json({ error: 'Artikel niet gevonden.' });
  }

  db.prepare('DELETE FROM artikelen WHERE id = ?').run(req.params.id);
  res.status(204).send();
});

module.exports = router;
