# Blog API

Een data-driven REST API voor een fictieve blog, gebouwd met **Node.js**, **Express** en **SQLite** (via `better-sqlite3`).

De API beheert twee entiteiten:
- **Categorieën** (`/api/categorieen`)
- **Artikelen** (`/api/artikelen`)

## Installatie en opstarten

1. Zorg dat **Node.js 20 of hoger** geïnstalleerd is (`node -v` om te controleren).
2. Clone deze repository:
   ```bash
   git clone <url-van-deze-repo>
   cd blog-api
   ```
3. Installeer de dependencies:
   ```bash
   npm install
   ```
4. Start de server:
   ```bash
   npm start
   ```
5. De server draait nu op [http://localhost:3000](http://localhost:3000). Surf naar deze URL in de browser voor een overzicht van alle beschikbare endpoints.

De SQLite-databank (`db/api.db`) wordt automatisch aangemaakt en gevuld met wat voorbeelddata bij de eerste opstart. Er is dus geen aparte database-server nodig.

## Endpoints (kort overzicht)

Volledige documentatie staat op de root (`/`) van de draaiende applicatie. Kort samengevat:

| Methode | Endpoint | Beschrijving |
|---|---|---|
| GET | `/api/categorieen?limit=&offset=` | Lijst van categorieën, met paginatie |
| GET | `/api/categorieen/search?naam=` | Zoeken op naam |
| GET | `/api/categorieen/:id` | Eén categorie |
| POST | `/api/categorieen` | Categorie toevoegen |
| PUT | `/api/categorieen/:id` | Categorie bijwerken |
| DELETE | `/api/categorieen/:id` | Categorie verwijderen |
| GET | `/api/artikelen?limit=&offset=` | Lijst van artikelen, met paginatie |
| GET | `/api/artikelen/search?titel=&auteur=` | Zoeken op titel en/of auteur |
| GET | `/api/artikelen/:id` | Eén artikel |
| POST | `/api/artikelen` | Artikel toevoegen |
| PUT | `/api/artikelen/:id` | Artikel bijwerken |
| DELETE | `/api/artikelen/:id` | Artikel verwijderen |

### Voorbeeld body voor een artikel (POST/PUT)

```json
{
  "titel": "Mijn eerste artikel",
  "inhoud": "Dit is de inhoud van het artikel.",
  "auteur": "Adam Akkay",
  "categorie_id": 1,
  "publicatiedatum": "2026-08-10"
}
```

### Validatie

- Verplichte velden mogen niet leeg zijn.
- `categorie_id` moet een geheel getal zijn (geen tekst) en moet verwijzen naar een bestaande categorie.
- `auteur` mag geen cijfers bevatten.
- `publicatiedatum` moet het formaat `JJJJ-MM-DD` hebben.

## Projectstructuur

```
blog-api/
├── db/
│   └── database.js      # Databaseconfiguratie, tabellen en seed-data
├── middleware/
│   └── validate.js       # Validatielogica voor beide entiteiten
├── routes/
│   ├── categorieen.js    # CRUD + search + paginatie voor categorieën
│   └── artikelen.js      # CRUD + search + paginatie voor artikelen
├── server.js              # Opstartpunt van de applicatie + documentatiepagina
├── package.json
└── .gitignore
```

## Bronvermelding

- Express.js documentatie: https://expressjs.com/
- better-sqlite3 documentatie: https://github.com/WiseLibs/better-sqlite3
- Node.js documentatie: https://nodejs.org/docs/latest/api/

## Overige opmerkingen

- De databank wordt lokaal opgeslagen als SQLite-bestand (`db/api.db`), dit bestand staat in `.gitignore` en wordt dus niet mee gecommit. Bij het klonen van de repo en het opstarten van de server wordt de databank automatisch opnieuw aangemaakt met voorbeelddata.
- Er is bewust gekozen voor SQLite in plaats van een externe databaseserver, zodat de reviewer het project meteen kan opstarten zonder extra configuratie.
