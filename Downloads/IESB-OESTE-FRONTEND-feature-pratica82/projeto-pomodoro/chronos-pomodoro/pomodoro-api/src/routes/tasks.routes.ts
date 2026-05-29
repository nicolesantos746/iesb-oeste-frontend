import { Router } from 'express';
import { prisma } from '../lib/prisma'

export const tasksRouter = Router();

tasksRouter.get('/', async (_req, res) => {
  const tasks = await prisma.task.findMany({
    orderBy: { createdAt: 'desc' },
  });

  return res.json(tasks);
});

tasksRouter.post('/', async (req, res) => {
  const { id, name, duration, type, startDate } = req.body as {
    id: string;
    name: string;
    duration: number;
    type: string;
    startDate: number;
  };

  const task = await prisma.task.create({
    data: { id, name, type, duration, startDate: BigInt(startDate) },
  });

  return res.status(201).json(task);
});

tasksRouter.patch('/:id/complete', async (req, res) => {
  const { id } = req.params;
  const { completedAt } = req.body as { completedAt: number };

  const task = await prisma.task.update({
    where: { id },
    data: { completedAt: BigInt(completedAt) },
  });

  return res.json(task);
});

tasksRouter.patch('/:id/interrupt', async (req, res) => {
  const { id } = req.params;
  const { interruptedAt } = req.body as { interruptedAt: number };

  const task = await prisma.task.update({
    where: { id },
    data: { interruptedAt: BigInt(interruptedAt) },
  });

  return res.json(task);
});

tasksRouter.delete('/:id', async (req, res) => {
  await prisma.task.deleteMany({});
  return res.status(204).send();
});