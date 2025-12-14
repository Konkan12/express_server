
import {Connection, Pool} from "pg";
import express from "express";
import dotenv from "dotenv"
import path from "path"
dotenv.config({path :path.join(process.cwd(), ".env")})

const app = express();
const port = 8000;

//DB
const pool = new Pool({
  connectionString :`${process.env.CONNECTION_STR}`
});

const initDB = async()=>{
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users(
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR (150) NOT NULL,
    age  INT,
    phone VARCHAR (20),
    address TEXT,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()

  )
    
    `)

    await pool.query(`
      CREATE TABLE IF NOT EXISTS todos(
      id SERIAL PRIMARY KEY,
      user_id INT REFERENCES users(id) ON DELETE CASCADE,
      title VARCHAR(200) NOT NULL,
      description TEXT,
      completed BOOLEAN DEFAULT FALSE,
      due_date DATE,
      created_at TIMESTAMP DEFAULT NOW(),
      updated_at TIMESTAMP DEFAULT NOW()
      )
      `)
}

initDB()

// parser
app.use(express.json());
// app.use (express.urlencoded())



app.get("/", (req, res) => {
  res.send("TypeScript + Express is working!");
});
app.post ("/",(req , res  ) => {
  console.log(req.body)
  res.status(202).json({
    sucess : true ,
    message : "API is Working"
  })
})

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
