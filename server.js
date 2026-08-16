const express = require('express');
const categorieenRouter = require('./routes/categorieen');
const artikelenRouter = require('./routes/artikelen');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use('/api/categorieen', categorieenRouter);
app.use('/api/artikelen', artikelenRouter);

// Documentatiepagina op de root van het project.
app.get('/', (req, res) => {
  res.type('html').send(buildDocsPage());
});

function buildDocsPage() {
  return `<!DOCTYPE html>
<html lang="nl">
<head>
  <meta charset="UTF-8">
  <title>Blog API - Documentatie</title>
</head>
<body>
  <h1>Blog API</h1>
  <p>
    Dit is een data-driven REST API gebouwd met Node.js, Express en SQLite.
    De API beheert twee entiteiten voor een fictieve blog: categorieën en artikelen.
  </p>

  <h2>Categorieën</h2>
  <table border="1" cellpadding="6" cellspacing="0">
    <thead>
      <tr>
        <th>Methode</th>
        <th>Endpoint</th>
        <th>Beschrijving</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>GET</td>
        <td>/api/categorieen</td>
        <td>Lijst van alle categorieën. Ondersteunt <code>?limit=</code> en <code>?offset=</code>.</td>
      </tr>
      <tr>
        <td>GET</td>
        <td>/api/categorieen/search?naam=</td>
        <td>Zoek categorieën op (een deel van) de naam.</td>
      </tr>
      <tr>
        <td>GET</td>
        <td>/api/categorieen/:id</td>
        <td>Details van één categorie.</td>
      </tr>
      <tr>
        <td>POST</td>
        <td>/api/categorieen</td>
        <td>Nieuwe categorie toevoegen. Body (JSON): naam, beschrijving</td>
      </tr>
      <tr>
        <td>PUT</td>
        <td>/api/categorieen/:id</td>
        <td>Bestaande categorie bijwerken. Body (JSON): naam, beschrijving</td>
      </tr>
      <tr>
        <td>DELETE</td>
        <td>/api/categorieen/:id</td>
        <td>Categorie verwijderen.</td>
      </tr>
    </tbody>
  </table>

  <h2>Artikelen</h2>
  <table border="1" cellpadding="6" cellspacing="0">
    <thead>
      <tr>
        <th>Methode</th>
        <th>Endpoint</th>
        <th>Beschrijving</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>GET</td>
        <td>/api/artikelen</td>
        <td>Lijst van alle artikelen. Ondersteunt <code>?limit=</code> en <code>?offset=</code>.</td>
      </tr>
      <tr>
        <td>GET</td>
        <td>/api/artikelen/search?titel=&auteur=</td>
        <td>Zoek artikelen op titel en/of auteur.</td>
      </tr>
      <tr>
        <td>GET</td>
        <td>/api/artikelen/:id</td>
        <td>Details van één artikel.</td>
      </tr>
      <tr>
        <td>POST</td>
        <td>/api/artikelen</td>
        <td>Nieuw artikel toevoegen. Body (JSON): titel, inhoud, auteur, categorie_id, publicatiedatum</td>
      </tr>
      <tr>
        <td>PUT</td>
        <td>/api/artikelen/:id</td>
        <td>Bestaand artikel bijwerken. Body (JSON): zoals hierboven.</td>
      </tr>
      <tr>
        <td>DELETE</td>
        <td>/api/artikelen/:id</td>
        <td>Artikel verwijderen.</td>
      </tr>
    </tbody>
  </table>

  <h2>Validatieregels</h2>
  <ul>
    <li>Verplichte velden mogen niet leeg zijn.</li>
    <li><code>categorie_id</code> moet een geheel getal zijn (geen tekst) en moet verwijzen naar een bestaande categorie.</li>
    <li><code>auteur</code> mag geen cijfers bevatten.</li>
    <li><code>publicatiedatum</code> moet het formaat JJJJ-MM-DD hebben (bv. 2026-01-15).</li>
  </ul>
</body>
</html>`;
}

// 404-afhandeling voor onbekende routes.
app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint niet gevonden.' });
});

app.listen(PORT, () => {
  console.log(`Server draait op http://localhost:${PORT}`);
});
