# Asset Guru

A property unification prototype that brings urban and rural property search into a React interface backed by an Express API.

![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?logo=express&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-7952B3?logo=bootstrap&logoColor=white)

## What it includes

- Urban and rural property search.
- Property details, ownership, and loan information displays.
- Location search integration code.
- Auction alerts and property report components.
- A backend that loads demonstration property records from JSON.

**Project status:** This is a prototype using mock data by default. Its records and reports are demonstrations, not verified government property records.

## Local setup

Prerequisites: Node.js and npm. Dependency versions are recorded in each package's lockfile; compatibility with a particular runtime should be checked before deployment.

```bash
git clone https://github.com/Aman6124/Asset-guru.git
cd Asset-guru
npm ci --prefix backend
npm ci --prefix frontend/asset
```

From the repository root, start the backend:

```bash
npm run dev --prefix backend
```

In a second terminal, also from the repository root:

```bash
npm start --prefix frontend/asset
```

- Frontend: [localhost:3000](http://localhost:3000)
- Backend: [localhost:5000](http://localhost:5000)
- Backend health check: [localhost:5000/health](http://localhost:5000/health)

Optional services, including chat and external location providers, may require their own configuration. Review the relevant route or connector before enabling them.

## Repository layout

```text
backend/
  index.js          Express server and property search routes
  routes/           Additional API and chat routes
  data/             Urban and rural demonstration records
  utils/            Data mapping and mock-data generation
frontend/asset/
  src/components/   Search, property details, reports, and alerts
  src/services/     API and location services
  src/api-connectors/
```

Use the root-level `backend/` and `frontend/asset/` directories for the commands above. A second project copy also exists under `Udaan-Hackthon-slave/`.

## API quick reference

The following routes are registered in `backend/index.js`:

- `GET /health` — server health response.
- `GET /test` — basic API response.
- `GET /dummy-properties` — combined demonstration records.
- `POST /urban-properties/search` — search urban properties.
- `POST /rural-properties/search` — search rural properties.
- Additional service routes are mounted under `/api/v1`.

Example:

```bash
curl -X POST http://localhost:5000/urban-properties/search -H "Content-Type: application/json" -d "{}"
```

Search currently falls back to the full corresponding dataset when no exact match is found.

## Further documentation

- [Auction alerts](README-Auction-Alerts.md)
- [Financial reports](README-Financial-Reports.md)
- [Report implementation notes](Financial-Report-Implementation-Summary.md)

## Development checks

```bash
npm run build --prefix frontend/asset
npm test --prefix frontend/asset
```

The root and backend `test` scripts are placeholders. Before deployment, review authentication, provider credentials, CORS, and data provenance.

## Contributing

Include reproduction steps for bugs and screenshots for interface changes. Keep changes focused, and state whether they affect mock data or an external integration.
