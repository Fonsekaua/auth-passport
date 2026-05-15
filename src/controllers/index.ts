import type { RequestHandler } from "express";
import dotend from "dotenv";
import * as model from "../models/index.js";
import type { Prisma } from "../generated/prisma/browser.js";
import { createToken } from "../config/passport/index.js";

dotend.config();

const ping: RequestHandler = async (req,res) => {
    res.status(200).json({pong:true});
}

const findUsers: RequestHandler = async (req,res) => {
    try{
        const users = await model.findUsers();
        console.log("USER", req.user);
        res.status(200).json({status: true, users: users.length > 0 ? users : "No users found"});
        
    }catch(err){
        res.status(500).json({error: err });
    }
}
const login: RequestHandler = async (req,res) => {
    const data:Prisma.UserCreateInput = req.body ;
    try{
        const {email,password} = data;
        const user = await model.findUserByUnique(data)
        const token = createToken(data); 
        res.status(200).json({status: true, user, token});

    }catch(err){ 
        res.status(500).json({error: err });
    }
}
const register: RequestHandler = async (req,res) => {
    const data = req.body;
    try{
        const {name,email,password} = data;
        const user = await model.createUser(data)

        res.status(201).json({message: `Usuário ${name} registrado com sucesso`,status: true, user: user});

    }catch(err){ 
        res.status(500).json({error: err });
    }
}
export {
    ping,
    login,
    register,
    findUsers
}