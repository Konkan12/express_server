
import express from "express";
import config from "./config";
import initDB from "./config/db"

import logger from "./middleweare/logger";
import { userRouters } from "./modules/user/user.routes";
import { todosRouters } from "./modules/todos/todos.routes";
import { authRoutes } from "./modules/auth/auth.routes";



const app = express();
const port = config.port
 

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(logger);


initDB()
// logger middlewere

// test route
app.get("/", (req, res) => {
  res.send("TypeScript + Express is working!");
});



/// routes
app.use("/users", userRouters);
app.use("/todos", todosRouters);

//auth Routes

app.use("/auth",authRoutes)




//todos CRUD




app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
