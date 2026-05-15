import express, { type ErrorRequestHandler, type RequestHandler } from "express";
import app from "./routes/index.js";
import dotenv from "dotenv";
import passport from "passport";
dotenv.config();

const PORT = process.env.PORT;
const server = express();
server.use(express.json()); // sempre colocar antes das rotas para garantir que o corpo da requisição seja processado corretamente
server.use(express.urlencoded({ extended: true })); // sempre colocar antes das rotas para garantir que o corpo da requisição seja processado corretamente
server.use(passport.initialize()); // sempre colocar antes das rotas para garantir que o Passport seja inicializado corretamente
server.use(app); 

server.use((req,res) => {
    res.status(404).json({status: false, message: "Not Found"});
})


server.listen(PORT,() => {
    console.log(`Server is running on http://localhost:${PORT}`);
})