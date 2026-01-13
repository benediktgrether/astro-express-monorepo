import express from "express";
import cors from "cors";
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import type { Todo, CreateTodoBody, PatchTodoBody } from "@acme/shared";

const app = express();

app.use(cors());
app.use(express.json());

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_PATH = path.join(__dirname, "../db.json");

type DB = {
  todos: Todo[];
};

async function readDB(): Promise<DB> {
  try {
    const raw = await fs.readFile(DB_PATH, "utf-8");
    const parsed = JSON.parse(raw) as Partial<DB>;
    return {
      todos: Array.isArray(parsed.todos) ? (parsed.todos as Todo[]) : [],
    };
  } catch {
    return { todos: [] };
  }
}

async function writeDB(db: DB): Promise<void> {
  await fs.writeFile(DB_PATH, JSON.stringify(db, null, 2), "utf-8");
}

app.get("/health", (_req, res) => {
  res.json({ ok: true });
});

app.get("/todos", async (_req, res) => {
  const db = await readDB();
  res.json(db.todos);
});

app.post("/todos", async (req, res) => {
  const body = req.body as CreateTodoBody;

  if (!body?.title || typeof body.title !== "string") {
    return res.status(400).json({ error: "title is required" });
  }

  const db = await readDB();
  const nextId = (db.todos.at(-1)?.id ?? 0) + 1;

  const todo: Todo = {
    id: nextId,
    title: body.title,
    done: false,
  };

  db.todos.push(todo);
  await writeDB(db);

  res.status(201).json(todo);
});

app.patch("/todos/:id", async (req, res) => {
  const id = Number(req.params.id);
  const body = req.body as PatchTodoBody;

  if (!Number.isFinite(id)) {
    return res.status(400).json({ error: "Invalid id" });
  }

  const db = await readDB();
  const idx = db.todos.findIndex((t) => t.id === id);

  if (idx === -1) {
    return res.status(404).json({ error: "Not found" });
  }

  const current = db.todos[idx];

  const updated: Todo = {
    ...current,
    ...(typeof body.title === "string" ? { title: body.title } : {}),
    ...(typeof body.done === "boolean" ? { done: body.done } : {}),
  };

  db.todos[idx] = updated;
  await writeDB(db);

  res.json(updated);
});

app.delete("/todos/:id", async (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isFinite(id)) {
    return res.status(400).json({ error: "Invalid id" });
  }

  const db = await readDB();
  const before = db.todos.length;

  db.todos = db.todos.filter((t) => t.id !== id);

  if (db.todos.length === before) {
    return res.status(404).json({ error: "Not found" });
  }

  await writeDB(db);
  res.status(204).end();
});

const port = 3333;
app.listen(port, () => {
  console.log(`API running on http://localhost:${port}`);
});