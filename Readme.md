# Astro + Express Monorepo (Todo API)

Dieses Repository ist ein **Lern- und Demo-Projekt**, das zeigt, wie man ein modernes **Frontend mit Astro** und eine **REST API mit Express** in einem **pnpm Monorepo** kombiniert.

Ziel ist es, die Grundlagen von:
- Frontend ↔ Backend Kommunikation
- REST APIs
- Persistenz ohne Datenbank
- sauberen Projektstrukturen

verständlich und praxisnah zu vermitteln.

---

## ✨ Features

- 🚀 **Astro Frontend**
- ⚙️ **Express REST API**
- 📦 **pnpm Workspaces (Monorepo)**
- 🧠 **Shared TypeScript Types**
- 💾 **Persistenz über `db.json`**
- 🔄 Vollständiges **CRUD** (Create, Read, Update, Delete)

---

## 🗂 Projektstruktur

```
.
├─ apps/
│  ├─ web/          # Astro Frontend
│  └─ api/          # Express API
│     ├─ db.json    # JSON "Datenbank"
│     └─ src/
│        └─ index.ts
├─ packages/
│  └─ shared/       # Gemeinsame TypeScript Types
├─ pnpm-workspace.yaml
└─ package.json
```

---

## 🔧 Voraussetzungen

- **Node.js ≥ 18**
- **pnpm**

Falls pnpm noch nicht installiert ist:
```bash
corepack enable
corepack prepare pnpm@latest --activate
```

---

## 📦 Installation

Im Projekt-Root ausführen:

```bash
pnpm install
```

---

## ▶️ Development starten

Startet **Frontend und API parallel**:

```bash
pnpm run dev
```

Danach laufen:

- 🌐 Astro Frontend:  
  http://localhost:4321

- 🔌 Express API:  
  http://localhost:3333  
  http://localhost:3333/health

---

## 🔌 API Endpoints

### Health Check
```
GET /health
```

### Todos abrufen
```
GET /todos
```

### Todo erstellen
```
POST /todos
Content-Type: application/json

{
  "title": "Neues Todo"
}
```

### Todo aktualisieren
```
PATCH /todos/:id
Content-Type: application/json

{
  "done": true
}
```

### Todo löschen
```
DELETE /todos/:id
```

---

## 💾 Persistenz

Die API speichert alle Todos in einer lokalen Datei:

```
apps/api/db.json
```

⚠️ **Hinweis:**  
Diese Lösung ist **nicht** für Produktion gedacht (kein Locking, keine Concurrency-Sicherheit).

---

## 🧠 Lernziele

Dieses Projekt eignet sich besonders, um zu lernen:

- Wie `fetch()` mit einer echten API funktioniert
- Warum Validierung im Backend wichtig ist
- Was HTTP-Statuscodes bedeuten
- Wie man Daten persistent speichert
- Wie Monorepos strukturiert sind

---

## 📄 Lizenz

MIT – frei nutzbar für Lern- und Demo-Zwecke.
