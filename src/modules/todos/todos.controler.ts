import { Request, Response } from "express";
import { todosService } from "./todos.service";

const createTodo = async (req: Request, res: Response) => {
  const { user_id, title } = req.body;

  if (!user_id || !title) {
    return res.status(400).json({
      success: false,
      message: "user_id and title are required",
    });
  }

  const result = await todosService.createTodo(user_id, title);

  res.status(201).json({
    success: true,
    data: result.rows[0],
  });
};

const getTodos = async (_req: Request, res: Response) => {
  const result = await todosService.getTodos();
  res.json(result.rows);
};

const getSingleTodo = async (req: Request, res: Response) => {
  const result = await todosService.getSingleTodo(Number(req.params.id));

  if (result.rows.length === 0) {
    return res.status(404).json({ message: "Todo not found" });
  }

  res.json(result.rows[0]);
};

const updateTodo = async (req: Request, res: Response) => {
  const { title, description, completed } = req.body;

  const result = await todosService.updateTodo(
    Number(req.params.id),
    title,
    description,
    completed
  );

  if (result.rows.length === 0) {
    return res.status(404).json({ message: "Todo not found" });
  }

  res.json(result.rows[0]);
};

const deleteTodo = async (req: Request, res: Response) => {
  const result = await todosService.deleteTodo(Number(req.params.id));

  if (result.rowCount === 0) {
    return res.status(404).json({ message: "Todo not found" });
  }

  res.json({ message: "Todo deleted" });
};

export const todosController = {
  createTodo,
  getTodos,
  getSingleTodo,
  updateTodo,
  deleteTodo,
};
