import express from "express";
import app from "./routes/index.js";
import dotenv from "dotenv";

dotenv.config();

const PORT = process.env.PORT;
const server = express();
server.use(express.json()); // sempre colocar antes das rotas para garantir que o corpo da requisição seja processado corretamente
server.use(express.urlencoded({ extended: true })); // sempre colocar antes das rotas para garantir que o corpo da requisição seja processado corretamente
server.use(app); 

 

server.listen(PORT,() => {
    console.log(`Server is running on http://localhost:${PORT}`);
})