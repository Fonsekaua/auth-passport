import type { RequestHandler } from "express";
import {passport} from "../config/passport/index.js";

const base64:RequestHandler = (req,res,next) => {
     passport.authenticate("basic",(err: unknown, user: Express.User) => {
        return user ? next() : res.status(401).json({status: false, message: "Não autorizado"});
    })(req,res,next);

}
const jwt: RequestHandler = (req,res,next) => {
    passport.authorize("jwt", (err: unknown, user: Express.User) => {
            req.user = user; // Armazena o usuário autenticado na requisição para uso posterior
            return user ? next() : res.status(401).json({status: false, message: "Não autorizado"});
    })(req,res,next);
}



export  {
    base64,
    jwt
};