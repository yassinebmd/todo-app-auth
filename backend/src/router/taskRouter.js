import express from "express";
import { PrismaClient } from "@prisma/client";
import auth from "../middleware/authMiddleware.js";

const router = express.Router();
const prisma = new PrismaClient();

router.use(auth);

router.get("/", async (req, res) => {
  const tasks = await prisma.task.findMany({ where: { userId: req.userId }, orderBy: { createdAt: "desc" } });
  res.json(tasks);
});

router.post("/", async (req, res) => {
  const { title } = req.body;
  if (!title) return res.status(400).json({ error: "title is required" });
  const task = await prisma.task.create({ data: { title, userId: req.userId } });
  res.status(201).json(task);
});

router.patch("/:id", async (req, res) => {
  const { id } = req.params;
  const { title, isDone } = req.body;
  const existing = await prisma.task.findFirst({ where: { id, userId: req.userId } });
  if (!existing) return res.status(404).json({ error: "Task not found" });

  const task = await prisma.task.update({
    where: { id },
    data: {
      ...(title !== undefined ? { title } : {}),
      ...(isDone !== undefined ? { isDone } : {}),
    },
  });
  res.json(task);
});

router.delete("/:id", async (req, res) => {
  const { id } = req.params;
  const existing = await prisma.task.findFirst({ where: { id, userId: req.userId } });
  if (!existing) return res.status(404).json({ error: "Task not found" });

  await prisma.task.delete({ where: { id } });
  res.status(204).end();
});

export default router;