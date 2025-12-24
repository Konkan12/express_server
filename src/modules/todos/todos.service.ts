import { pool } from "../../config/db";

const createTodo = async (payload: Record<string, unknown>) => {
  const { user_id, title } = payload as {
    user_id: number;
    title: string;
  };

  return pool.query(
    `INSERT INTO todos (user_id, title) VALUES ($1, $2) RETURNING *`,
    [user_id, title]
  );
};


const getTodos = async () => {
  return pool.query(`SELECT * FROM todos`);
};

const getSingleTodo = async (id: number) => {
  return pool.query(`SELECT * FROM todos WHERE id = $1`, [id]);
};

const updateTodo = async (
  id: number,
  title?: string,
  description?: string,
  completed?: boolean
) => {
  return pool.query(
    `UPDATE todos
     SET title = COALESCE($1, title),
         description = COALESCE($2, description),
         completed = COALESCE($3, completed),
         updated_at = NOW()
     WHERE id = $4
     RETURNING *`,
    [title, description, completed, id]
  );
};

const deleteTodo = async (id: number) => {
  return pool.query(`DELETE FROM todos WHERE id = $1`, [id]);
};

export const todosService = {
  createTodo,
  getTodos,
  getSingleTodo,
  updateTodo,
  deleteTodo,
};
