"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const crypto_1 = require("crypto");
const app = (0, express_1.default)();
const PORT = 3001;
app.use(express_1.default.json());
const todos = [];
app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
});
app.get("/api/todos", (req, res) => {
    res.json(todos);
});
app.post("/api/todos", (req, res) => {
    const { title } = req.body;
    const todo = { id: (0, crypto_1.randomUUID)(), title, completed: false };
    todos.push(todo);
    res.status(201).json(todo);
});
app.patch("/api/todos/:id", (req, res) => {
    const todo = todos.find((t) => t.id === req.params.id);
    if (!todo)
        return res.status(404).json({ error: "Not found" });
    todo.completed = !todo.completed;
    res.json(todo);
});
app.delete("/api/todos/:id", (req, res) => {
    const index = todos.findIndex((t) => t.id === req.params.id);
    if (index === -1)
        return res.status(404).json({ error: "Not found" });
    todos.splice(index, 1);
    res.status(204).end();
});
app.listen(PORT, () => {
    console.log(`API running on http://localhost:${PORT}`);
});
//# sourceMappingURL=index.js.map