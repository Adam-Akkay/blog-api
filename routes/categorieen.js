const express = require('express');
const router = express.Router();
const db = require('../db/database');
const { validateCategorie } = require('../middleware/validate');

function isBlankQuery(value) {
  return value === undefined || value === null || String(value).trim() === '';
}

// GET /api/categorieen?limit=&offset=
// Lijst van alle categorieën, met paginatie.
router.get('/', (req, res) => {
  let { limit, offset } = req.query;
  limit = parseInt(limit, 10);
  offset = parseInt(offset, 10);
  if (isNaN(limit) || limit <= 0) limit = 20;
  if (isNaN(offset) || offset < 0) offset = 0;

  const data = db
    .prepare('SELECT * FROM categorieen ORDER BY id LIMIT ? OFFSET ?')
    .all(limit, offset);
  const total = db.prepare('SELECT COUNT(*) AS c FROM categorieen').get().c;

  res.json({ total, limit, offset, data });
});

// GET /api/categorieen/search?naam=...
// Let op: deze route moet vóór "/:id" staan, anders vangt Express "search" op als een id.
router.get('/search', (req, res) => {
  const { naam } = req.query;

  if (isBlankQuery(naam)) {
    return res.status(400).json({
      error: 'Geef een "naam" query parameter mee om op te zoeken, bv. /api/categorieen/search?naam=tech',
    });
  }

  const data = db
    .prepare('SELECT * FROM categorieen WHERE naam LIKE ?')
    .all(`%${naam}%`);

  res.json({ data });
});

// GET /api/categorieen/:id
router.get('/:id', (req, res) => {
  const categorie = db.prepare('SELECT * FROM categorieen WHERE id = ?').get(req.params.id);

  if (!categorie) {
    return res.status(404).json({ error: 'Categorie niet gevonden.' });
  }

  res.json(categorie);
});

// POST /api/categorieen
router.post('/', validateCategorie, (req, res) => {
  const { naam, beschrijving } = req.body;

  const result = db
    .prepare('INSERT INTO categorieen (naam, beschrijving) VALUES (?, ?)')
    .run(naam.trim(), beschrijving.trim());

  const nieuweCategorie = db
    .prepare('SELECT * FROM categorieen WHERE id = ?')
    .get(result.lastInsertRowid);

  res.status(201).json(nieuweCategorie);
});

// PUT /api/categorieen/:id
router.put('/:id', validateCategorie, (req, res) => {
  const bestaande = db.prepare('SELECT * FROM categorieen WHERE id = ?').get(req.params.id);

  if (!bestaande) {
    return res.status(404).json({ error: 'Categorie niet gevonden.' });
  }

  const { naam, beschrijving } = req.body;

  db.prepare('UPDATE categorieen SET naam = ?, beschrijving = ? WHERE id = ?').run(
    naam.trim(),
    beschrijving.trim(),
    req.params.id
  );

  const bijgewerkt = db.prepare('SELECT * FROM categorieen WHERE id = ?').get(req.params.id);
  res.json(bijgewerkt);
});

// DELETE /api/categorieen/:id
router.delete('/:id', (req, res) => {
  const bestaande = db.prepare('SELECT * FROM categorieen WHERE id = ?').get(req.params.id);

  if (!bestaande) {
    return res.status(404).json({ error: 'Categorie niet gevonden.' });
  }

  db.prepare('DELETE FROM categorieen WHERE id = ?').run(req.params.id);
  res.status(204).send();
});

module.exports = router;
