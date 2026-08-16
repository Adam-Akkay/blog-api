const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

function isBlank(value) {
  return value === undefined || value === null || String(value).trim() === '';
}

function bevatCijfers(value) {
  return /\d/.test(String(value));
}

function isGeheelGetalString(value) {
  return /^\d+$/.test(String(value).trim());
}

function validateCategorie(req, res, next) {
  const { naam, beschrijving } = req.body || {};
  const errors = [];

  if (isBlank(naam)) {
    errors.push('Het veld "naam" is verplicht en mag niet leeg zijn.');
  }
  if (isBlank(beschrijving)) {
    errors.push('Het veld "beschrijving" is verplicht en mag niet leeg zijn.');
  }

  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  next();
}

function validateArtikel(req, res, next) {
  const { titel, inhoud, auteur, categorie_id, publicatiedatum } = req.body || {};
  const errors = [];

  if (isBlank(titel)) {
    errors.push('Het veld "titel" is verplicht en mag niet leeg zijn.');
  }

  if (isBlank(inhoud)) {
    errors.push('Het veld "inhoud" is verplicht en mag niet leeg zijn.');
  }

  if (isBlank(auteur)) {
    errors.push('Het veld "auteur" is verplicht en mag niet leeg zijn.');
  } else if (bevatCijfers(auteur)) {
    errors.push('Het veld "auteur" mag geen cijfers bevatten.');
  }

  if (isBlank(categorie_id)) {
    errors.push('Het veld "categorie_id" is verplicht.');
  } else if (!isGeheelGetalString(categorie_id)) {
    errors.push('Het veld "categorie_id" moet een geheel getal zijn (geen tekst).');
  }

  if (isBlank(publicatiedatum)) {
    errors.push('Het veld "publicatiedatum" is verplicht.');
  } else if (!DATE_REGEX.test(String(publicatiedatum).trim())) {
    errors.push('Het veld "publicatiedatum" moet het formaat JJJJ-MM-DD hebben (bv. 2026-01-15).');
  }

  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  next();
}

module.exports = { validateCategorie, validateArtikel };
