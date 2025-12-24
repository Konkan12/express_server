import express from "express";
import { todosController } from "./todos.controler";

const router = express.Router();

router.post("/", todosController.createTodo);
router.get("/", todosController.getTodos);
router.get("/:id", todosController.getSingleTodo);
router.put("/:id", todosController.updateTodo);
router.delete("/:id", todosController.deleteTodo);

export const todosRouters = router;

